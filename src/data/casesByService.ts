/**
 * Mapeamento case-prediais <-> páginas de serviço.
 * Cada case declara as URLs canônicas dos serviços envolvidos
 * (campo `servicosRelacionados.to`). Aqui invertemos a relação
 * para que cada página de serviço possa listar os cases reais.
 */
import { CASES_PREDIAIS, type CasoPredial } from "./casesPrediais";

/** Rota canônica de cada hub de serviço. */
export const SERVICE_ROUTES = [
  "/eletrica",
  "/hidraulica",
  "/drywall",
  "/pintura",
  "/cftv",
  "/ar-condicionado",
  "/marido-de-aluguel",
  "/interfones",
  "/fechaduras",
] as const;
export type ServiceRoute = (typeof SERVICE_ROUTES)[number];

export const getCasesByService = (route: ServiceRoute | string): CasoPredial[] => {
  return CASES_PREDIAIS.filter((c) =>
    c.servicosRelacionados.some((s) => s.to === route),
  );
};

/** Para a página /cases-b2b: índice de filtros disponíveis. */
export const CASE_SEGMENTS = Array.from(
  new Set(CASES_PREDIAIS.map((c) => c.segmento)),
) as CasoPredial["segmento"][];

export const CASE_BAIRROS = Array.from(
  new Set(CASES_PREDIAIS.map((c) => `${c.bairro} — ${c.cidade}`)),
).sort();

export const SEGMENT_LABEL: Record<CasoPredial["segmento"], string> = {
  condominio: "Condomínio",
  imobiliaria: "Imobiliária",
  empresa: "Empresa",
  alto_padrao: "Alto padrão",
};

/** Serviços presentes nos cases (rota canônica + rótulo) para filtro público. */
export const CASE_SERVICES: { to: string; label: string }[] = Array.from(
  new Map(
    CASES_PREDIAIS.flatMap((c) => c.servicosRelacionados).map((s) => [s.to, s]),
  ).values(),
).sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));