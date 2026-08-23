import { t as CASES_PREDIAIS } from "./casesPrediais-B2OspsWL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/casesByService-CsOLQB3U.js
/**
* Mapeamento case-prediais <-> páginas de serviço.
* Cada case declara as URLs canônicas dos serviços envolvidos
* (campo `servicosRelacionados.to`). Aqui invertemos a relação
* para que cada página de serviço possa listar os cases reais.
*/
var getCasesByService = (route) => {
	return CASES_PREDIAIS.filter((c) => c.servicosRelacionados.some((s) => s.to === route));
};
/** Para a página /cases-b2b: índice de filtros disponíveis. */
var CASE_SEGMENTS = Array.from(new Set(CASES_PREDIAIS.map((c) => c.segmento)));
var CASE_BAIRROS = Array.from(new Set(CASES_PREDIAIS.map((c) => `${c.bairro} — ${c.cidade}`))).sort();
var SEGMENT_LABEL = {
	condominio: "Condomínio",
	imobiliaria: "Imobiliária",
	empresa: "Empresa",
	alto_padrao: "Alto padrão"
};
/** Serviços presentes nos cases (rota canônica + rótulo) para filtro público. */
var CASE_SERVICES = Array.from(new Map(CASES_PREDIAIS.flatMap((c) => c.servicosRelacionados).map((s) => [s.to, s])).values()).sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
//#endregion
export { getCasesByService as a, SEGMENT_LABEL as i, CASE_SEGMENTS as n, CASE_SERVICES as r, CASE_BAIRROS as t };
