//#region node_modules/.nitro/vite/services/ssr/assets/warmRoute-DX2PEC2l.js
/**
* Registry de rotas conhecidas. Para 400+ rotas n\u00e3o vale a pena listar todas;
* mapeamos as mais trafegadas + matchers de prefixo (din\u00e2micas).
*/
var EXACT = {
	"/": () => import("./Index-CvaExvIh.mjs"),
	"/index": () => import("./Index-CvaExvIh.mjs"),
	"/servicos": () => import("./Servicos-BqSQ0q-F.mjs"),
	"/eletrica": () => import("./Eletrica-C6-b0Sf0.mjs"),
	"/hidraulica": () => import("./Hidraulica-Cn1-wsFj.mjs"),
	"/pintura": () => import("./Pintura-BGkEDtV7.mjs"),
	"/marido-de-aluguel": () => import("./MaridoDeAluguel-GyIPPaBD.mjs"),
	"/informatica": () => import("./Informatica-CtWKSFX7.mjs"),
	"/cftv": () => import("./CFTV-CkUim3F1.mjs"),
	"/fechaduras": () => import("./Fechaduras-DPP1J43W.mjs"),
	"/guincho": () => import("./Guincho-BXnzTXUT.mjs"),
	"/ar-condicionado": () => import("./ArCondicionado-CHZv6JvI.mjs"),
	"/drywall": () => import("./Drywall-CQzcIycL.mjs"),
	"/interfones": () => import("./Interfones-CHAC1D6E.mjs"),
	"/assistencia-tecnica": () => import("./AssistenciaTecnica-gFWDESyI.mjs"),
	"/assistencia-premium": () => import("./AssistenciaPremium-CepPXLGU.mjs"),
	"/cidades-atendidas": () => import("./CidadesAtendidas-Bw7uilYC.mjs"),
	"/bairros-atendidos": () => import("./BairrosAtendidos-lyUyp1W1.mjs"),
	"/blog": () => import("./Blog-DdgC1wuW.mjs"),
	"/contato": () => import("./Contato-CYuUw18O.mjs"),
	"/garantias": () => import("./Garantias-whjw4udJ.mjs"),
	"/precos": () => import("./Precos-C1MPC5r3.mjs"),
	"/tabela-de-precos": () => import("./TabelaPrecos-Bqba-Mqt.mjs"),
	"/comunidade": () => import("./Comunidade-BPw3HTsh.mjs"),
	"/facilities": () => import("./Facilities-C2H71zNd.mjs"),
	"/facilities/abrir-chamado": () => import("./B2BIntake-CBZCjpGE.mjs"),
	"/curitiba": () => import("./Curitiba-BBB8Ae-P.mjs"),
	"/sao-jose-dos-pinhais": () => import("./SaoJoseDosPinhais-qy4OaPx_.mjs"),
	"/pinhais": () => import("./Pinhais-DXCySNdL.mjs"),
	"/colombo": () => import("./Colombo-CkDbzaIb.mjs"),
	"/araucaria": () => import("./Araucaria-fvWK_a2U.mjs"),
	"/campo-largo": () => import("./CampoLargo-Be-l0le-.mjs")
};
/** Matchers de prefixo para rotas din\u00e2micas. Primeiro match vence. */
var PREFIX = [
	[/^\/blog\//, () => import("./BlogPost-yVdw3ztw.mjs")],
	[/^\/hidraulica\//, () => import("./HidraulicaLocal-BMAV6zvV.mjs")],
	[/^\/interfones\//, () => import("./InterfonesLocal-cxSxBr4n.mjs")],
	[/^\/facilities\//, () => import("./Facilities-C2H71zNd.mjs")],
	[/^\/local\//, () => import("./BairroServicoPage-DqnJeOr2.mjs")],
	[/^\/tecnicos\//, () => import("./TecnicosBairro-qD_1Ye6J.mjs")],
	[/^\/construcao\//, () => import("./ConstrucaoCategoria-zEgcevx5.mjs")],
	[/^\/eletronicos\//, () => import("./EletronicosCategoria-Bgw-dPIr.mjs")],
	[/^\/premium\//, () => import("./ReparoMacBookCuritiba-BxLwEM-O.mjs")]
];
var cache = /* @__PURE__ */ new Map();
function resolveImporter(pathname) {
	if (EXACT[pathname]) return EXACT[pathname];
	for (const [re, imp] of PREFIX) if (re.test(pathname)) return imp;
	return null;
}
/**
* Aquece (faz import din\u00e2mico) o chunk da rota.
* Retorna a Promise cacheada; chamadas repetidas para o mesmo pathname
* reutilizam a Promise em voo. No-op silencioso para rotas n\u00e3o registradas.
*/
function warmRoute(pathname) {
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
function hasWarmer(pathname) {
	return resolveImporter(normalize(pathname)) !== null;
}
function isWarmed(pathname) {
	return cache.has(normalize(pathname));
}
function normalize(p) {
	if (!p) return "/";
	const q = p.split("?")[0].split("#")[0];
	if (q.length > 1 && q.endsWith("/")) return q.slice(0, -1);
	return q || "/";
}
/** Pr\u00e9-aquece as rotas de maior tr\u00e1fego ap\u00f3s o mount inicial. */
function prewarmTopRoutes() {
	const TOP = [
		"/eletrica",
		"/hidraulica",
		"/informatica",
		"/marido-de-aluguel",
		"/assistencia-tecnica",
		"/servicos"
	];
	(typeof window !== "undefined" && window.requestIdleCallback || ((cb) => setTimeout(cb, 200)))(() => {
		for (const r of TOP) warmRoute(r);
	});
}
//#endregion
export { warmRoute as i, isWarmed as n, prewarmTopRoutes as r, hasWarmer as t };
