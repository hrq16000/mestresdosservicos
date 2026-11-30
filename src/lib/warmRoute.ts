/**
 * warmRoute — cache de imports din\u00e2micos por pathname.
 * Reaproveita o registry de routePrefetch.ts (mant\u00e9m uma \u00fanica fonte de verdade)
 * e expande com matchers de prefixo para rotas din\u00e2micas comuns.
 *
 * Devolve sempre a MESMA Promise para o mesmo pathname (Map cache), de modo que
 * pointerover/pointerdown/focusin disparem o download e o click subsequente
 * apenas aguarde a Promise j\u00e1 em voo.
 */

type Importer = () => Promise<unknown>;

/**
 * Registry de rotas conhecidas. Para 400+ rotas n\u00e3o vale a pena listar todas;
 * mapeamos as mais trafegadas + matchers de prefixo (din\u00e2micas).
 */
const EXACT: Record<string, Importer> = {
  "/": () => import("@/pages/Index"),
  "/index": () => import("@/pages/Index"),
  "/servicos": () => import("@/pages/Servicos"),
  "/eletrica": () => import("@/pages/Eletrica"),
  "/hidraulica": () => import("@/pages/Hidraulica"),
  "/pintura": () => import("@/pages/Pintura"),
  "/marido-de-aluguel": () => import("@/pages/MaridoDeAluguel"),
  "/informatica": () => import("@/pages/Informatica"),
  "/cftv": () => import("@/pages/CFTV"),
  "/fechaduras": () => import("@/pages/Fechaduras"),
  "/guincho": () => import("@/pages/Guincho"),
  "/ar-condicionado": () => import("@/pages/ArCondicionado"),
  "/drywall": () => import("@/pages/Drywall"),
  "/interfones": () => import("@/pages/Interfones"),
  "/assistencia-tecnica": () => import("@/pages/AssistenciaTecnica"),
  "/assistencia-premium": () => import("@/pages/AssistenciaPremium"),
  "/cidades-atendidas": () => import("@/pages/CidadesAtendidas"),
  "/bairros-atendidos": () => import("@/pages/BairrosAtendidos"),
  "/blog": () => import("@/pages/Blog"),
  "/contato": () => import("@/pages/Contato"),
  "/garantias": () => import("@/pages/Garantias"),
  "/precos": () => import("@/pages/Precos"),
  "/tabela-de-precos": () => import("@/pages/TabelaPrecos"),
  "/comunidade": () => import("@/pages/Comunidade"),
  "/facilities": () => import("@/pages/facilities/Facilities"),
  "/facilities/abrir-chamado": () => import("@/pages/facilities/B2BIntake"),
  "/curitiba": () => import("@/pages/Curitiba"),
  "/sao-jose-dos-pinhais": () => import("@/pages/SaoJoseDosPinhais"),
  "/pinhais": () => import("@/pages/Pinhais"),
  "/colombo": () => import("@/pages/Colombo"),
  "/araucaria": () => import("@/pages/Araucaria"),
  "/campo-largo": () => import("@/pages/CampoLargo"),
};

/** Matchers de prefixo para rotas din\u00e2micas. Primeiro match vence. */
const PREFIX: Array<[RegExp, Importer]> = [
  [/^\/blog\//, () => import("@/pages/BlogPost")],
  [/^\/hidraulica\//, () => import("@/pages/HidraulicaLocal")],
  [/^\/interfones\//, () => import("@/pages/InterfonesLocal")],
  [/^\/facilities\//, () => import("@/pages/facilities/Facilities")],
  [/^\/local\//, () => import("@/components/BairroServicoPage")],
  [/^\/tecnicos\//, () => import("@/pages/TecnicosBairro")],
  [/^\/construcao\//, () => import("@/pages/ConstrucaoCategoria")],
  [/^\/eletronicos\//, () => import("@/pages/EletronicosCategoria")],
  [/^\/premium\//, () => import("@/pages/premium/ReparoMacBookCuritiba")],
];

const cache = new Map<string, Promise<unknown>>();

function resolveImporter(pathname: string): Importer | null {
  if (EXACT[pathname]) return EXACT[pathname];
  for (const [re, imp] of PREFIX) {
    if (re.test(pathname)) return imp;
  }
  return null;
}

/**
 * Aquece (faz import din\u00e2mico) o chunk da rota.
 * Retorna a Promise cacheada; chamadas repetidas para o mesmo pathname
 * reutilizam a Promise em voo. No-op silencioso para rotas n\u00e3o registradas.
 */
export function warmRoute(pathname: string): Promise<unknown> {
  const key = normalize(pathname);
  const cached = cache.get(key);
  if (cached) return cached;
  const imp = resolveImporter(key);
  if (!imp) {
    const noop = Promise.resolve();
    cache.set(key, noop);
    return noop;
  }
  const p = imp().catch((err) => {
    cache.delete(key);
    throw err;
  });
  cache.set(key, p);
  return p;
}

export function hasWarmer(pathname: string): boolean {
  return resolveImporter(normalize(pathname)) !== null;
}

export function isWarmed(pathname: string): boolean {
  return cache.has(normalize(pathname));
}

function normalize(p: string): string {
  if (!p) return "/";
  const q = p.split("?")[0].split("#")[0];
  if (q.length > 1 && q.endsWith("/")) return q.slice(0, -1);
  return q || "/";
}

/** Pr\u00e9-aquece as rotas de maior tr\u00e1fego ap\u00f3s o mount inicial. */
export function prewarmTopRoutes(): void {
  if (typeof window === "undefined" || prewarmStarted) return;
  prewarmStarted = true;
  const top = [
    "/eletrica",
    "/hidraulica",
    "/informatica",
    "/marido-de-aluguel",
    "/assistencia-tecnica",
    "/servicos",
  ].filter((path) => path !== normalize(window.location.pathname) && !isWarmed(path));

  const schedule = (callback: () => void) => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(callback);
    } else {
      window.setTimeout(callback, 250);
    }
  };
  queueIdleRouteWarmers(top, schedule, warmRoute);
}

let prewarmStarted = false;

/**
 * One background route per idle period, awaiting its import before scheduling
 * the next. Intent-driven prefetch and click navigation still use warmRoute
 * immediately and can reuse its in-flight promise.
 */
export function queueIdleRouteWarmers(
  routes: readonly string[],
  schedule: (callback: () => void) => void,
  warm: (path: string) => Promise<unknown>,
): void {
  let index = 0;
  const next = () => {
    if (index >= routes.length) return;
    schedule(() => {
      const path = routes[index++];
      // A failed background import must not create an unhandled rejection or
      // prevent the remaining routes from warming (warmRoute evicts failures).
      void Promise.resolve().then(() => warm(path)).catch(() => undefined).then(next);
    });
  };
  next();
}
