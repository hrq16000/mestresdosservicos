/**
 * Mapa estático de rotas → dynamic import dos chunks lazy declarados em App.tsx.
 * Permite "esquentar" o chunk da próxima página antes do clique (hover/viewport),
 * reduzindo o tempo até a próxima rota sem aumentar o JS inicial.
 *
 * Mantemos apenas as rotas usadas pelo FacilitiesNav / FacilitiesInlineLinks.
 */
type Importer = () => Promise<unknown>;

const REGISTRY: Record<string, Importer> = {
  "/facilities": () => import("@/pages/facilities/Facilities"),
  "/facilities/o-que-e-facilities": () => import("@/pages/facilities/OQueEFacilities"),
  "/facilities/manutencao-predial-curitiba": () => import("@/pages/facilities/ManutencaoPredialCuritiba"),
  "/facilities/zeladoria-predial-curitiba": () => import("@/pages/facilities/ZeladoriaPredialCuritiba"),
  "/facilities/condominios": () => import("@/pages/facilities/FacilitiesCondominios"),
  "/facilities/imobiliarias": () => import("@/pages/facilities/FacilitiesImobiliarias"),
  "/facilities/alto-padrao": () => import("@/pages/facilities/FacilitiesAltoPadrao"),
  "/facilities/abrir-chamado": () => import("@/pages/facilities/B2BIntake"),
  "/facilities/cases": () => import("@/pages/facilities/CasosPrediais"),
  "/facilities/checklist-pmoc": () => import("@/pages/facilities/LeadMagnetPMOC"),
  "/facilities/garantia-15-anos": () => import("@/pages/facilities/Garantia15Anos"),
  "/facilities/garantia-30-anos": () => import("@/pages/facilities/Garantia30Anos"),
  "/garantias": () => import("@/pages/Garantias"),
  "/eletrica": () => import("@/pages/Eletrica"),
  "/hidraulica": () => import("@/pages/Hidraulica"),
  "/marido-de-aluguel": () => import("@/pages/MaridoDeAluguel"),
  "/pintura": () => import("@/pages/Pintura"),
  "/informatica": () => import("@/pages/Informatica"),
  "/cftv": () => import("@/pages/CFTV"),
  "/assistencia-premium": () => import("@/pages/AssistenciaPremium"),
  "/cidades-atendidas": () => import("@/pages/CidadesAtendidas"),
  "/bairros-atendidos": () => import("@/pages/BairrosAtendidos"),
  "/blog": () => import("@/pages/Blog"),
  "/contato": () => import("@/pages/Contato"),
};

const prefetched = new Set<string>();

/** Aquece o chunk da rota (no-op se já feito ou se a rota não está no registry). */
export function prefetchRoute(path: string): void {
  if (prefetched.has(path)) return;
  const importer = REGISTRY[path];
  if (!importer) return;
  prefetched.add(path);
  const idle =
    (typeof window !== "undefined" && (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback) ||
    ((cb: () => void) => setTimeout(cb, 200));
  idle(() => {
    importer().catch(() => prefetched.delete(path));
  });
}

export function hasPrefetcher(path: string): boolean {
  return path in REGISTRY;
}