// ported from main.tsx — client-side init that ran before/after createRoot render.
// Called once from __root.tsx's RootComponent useEffect (client only).
import { initWebVitals } from "./webVitals";
import { initErrorMonitor } from "./errorMonitor";

let initialized = false;

export function initRootClient() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  // Monitoramento global de erros (window/promise/blank-screen)
  initErrorMonitor();

  // Sentry: depende de DSN e não é crítico para a primeira dobra → idle.
  const ric =
    (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback || ((cb: () => void) => setTimeout(cb, 250));
  // Não transfere/avalia o SDK (incluindo replay) quando não há DSN.
  // Com DSN, carrega o módulo fora do caminho inicial; errorMonitor segue ativo.
  const env = (import.meta as unknown as { env?: Record<string, string> }).env ?? {};
  if (env.VITE_SENTRY_DSN) {
    ric(() => { void import("./sentry").then(({ initSentry }) => initSentry()).catch(() => {}); });
  }

  /**
   * Recuperação de chunks inválidos após deploy novo.
   * Quando o servidor invalida os JS antigos, qualquer rota lazy lança
   * `vite:preloadError` / `ChunkLoadError`. Recarregamos a página UMA única vez
   * (flag em sessionStorage) para baixar os assets novos sem entrar em loop.
   */
  const RELOAD_FLAG = "__chunk_reloaded__";
  const onChunkError = (err?: unknown) => {
    const msg = err instanceof Error ? err.message : String(err ?? "");
    if (!/chunk|preload|dynamic|importing/i.test(msg)) return;
    if (sessionStorage.getItem(RELOAD_FLAG)) return;
    sessionStorage.setItem(RELOAD_FLAG, "1");
    window.location.reload();
  };
  window.addEventListener("vite:preloadError", (e: Event) => {
    e.preventDefault();
    onChunkError((e as unknown as { payload?: unknown }).payload);
  });
  window.addEventListener("error", (e) => {
    if (e?.error?.name === "ChunkLoadError") onChunkError(e.error);
  });
  // Limpa o flag após carga bem-sucedida
  window.addEventListener("load", () => {
    setTimeout(() => sessionStorage.removeItem(RELOAD_FLAG), 2000);
  });

  // Coleta CLS/LCP por rota — não crítico, adia para idle.
  ric(() => initWebVitals());

  /**
   * Scroll-reveal global: marca toda <section> com [data-reveal] e revela
   * via IntersectionObserver. Roda uma vez no mount + reaplica em mudanças
   * de rota (MutationObserver no body). Respeita prefers-reduced-motion.
   */
  // Aplica classes de rota no <body> para CSS global (reduced-motion + home flatten)
  const applyRouteClass = () => {
    const p = window.location.pathname;
    const b = document.body;
    b.classList.toggle("route-admin", p.startsWith("/admin"));
    b.classList.toggle("route-local", p.startsWith("/local"));
    b.classList.toggle("route-home", p === "/" || p === "/index");
  };
  applyRouteClass();
  // Reaplica em mudanças de rota (SPA via pushState/popstate)
  const _push = history.pushState;
  history.pushState = function (...args) {
    const r = _push.apply(this, args as Parameters<typeof history.pushState>);
    queueMicrotask(applyRouteClass);
    return r;
  };
  window.addEventListener("popstate", applyRouteClass);

  /**
   * IMPORTANTE (SSR/hidratação): o scroll-reveal muta o DOM (data-reveal +
   * classes) em nós renderizados pelo servidor. Se isso rodar enquanto o React
   * ainda hidrata subtrees lazy/Suspense, gera hydration mismatch. Por isso o
   * setup só começa depois do `load` da página + um ciclo de idle — quando a
   * hidratação inicial já terminou — e o MutationObserver só marca nós novos
   * (renderizados no cliente), nunca durante a hidratação.
   */
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const startReveal = () => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-revealed");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );

      const tag = (root: ParentNode) => {
        // Não aplica scroll-reveal em rotas administrativas (UX/operacional)
        if (window.location.pathname.startsWith("/admin")) return;
        // Não aplica scroll-reveal em páginas de bairro×serviço (/local)
        // — prioriza LCP/CLS estáveis para SEO local.
        if (window.location.pathname.startsWith("/local")) return;
        // A Home mobile já tem o conteúdo SSR visível. Evita observar e
        // animar centenas de nós fora da dobra em aparelhos mais lentos.
        if ((window.location.pathname === "/" || window.location.pathname === "/index")
          && window.matchMedia("(max-width: 767px)").matches) return;
        root.querySelectorAll<HTMLElement>("section:not([data-reveal])").forEach((el) => {
          // Skip se estiver dentro de áreas críticas/admin marcadas com data-no-reveal
          if (el.closest("[data-no-reveal]")) return;
          el.setAttribute("data-reveal", "");
          io.observe(el);
        });
      };

      tag(document);
      const mo = new MutationObserver((mutations) => {
        for (const m of mutations) {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === 1) tag(n as HTMLElement);
          });
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    };

    const scheduleReveal = () => ric(startReveal);
    if (document.readyState === "complete") {
      scheduleReveal();
    } else {
      window.addEventListener("load", scheduleReveal, { once: true });
    }
  }
}
