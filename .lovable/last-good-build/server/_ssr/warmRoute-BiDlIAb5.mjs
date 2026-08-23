//#region node_modules/.nitro/vite/services/ssr/assets/warmRoute-BiDlIAb5.js
/**
* Registry de rotas conhecidas. Para 400+ rotas n\u00e3o vale a pena listar todas;
* mapeamos as mais trafegadas + matchers de prefixo (din\u00e2micas).
*/
var EXACT = {
	"/": () => import("./Index-DIp9wpa2.mjs"),
	"/index": () => import("./Index-DIp9wpa2.mjs"),
	"/servicos": () => import("./Servicos-BeLC0Crp.mjs"),
	"/eletrica": () => import("./Eletrica-DfDZxW-9.mjs"),
	"/hidraulica": () => import("./Hidraulica-BoujfUFv.mjs"),
	"/pintura": () => import("./Pintura-C5U-BtXD.mjs"),
	"/marido-de-aluguel": () => import("./MaridoDeAluguel-BlFiKEly.mjs"),
	"/informatica": () => import("./Informatica-B2PmJ_V3.mjs"),
	"/cftv": () => import("./CFTV-C0BHLV6V.mjs"),
	"/fechaduras": () => import("./Fechaduras-ClIdwK4z.mjs"),
	"/guincho": () => import("./Guincho-DJmcwIX7.mjs"),
	"/ar-condicionado": () => import("./ArCondicionado-CGu6uL1l.mjs"),
	"/drywall": () => import("./Drywall-pUCD3LYa.mjs"),
	"/interfones": () => import("./Interfones-DeURS_S7.mjs"),
	"/assistencia-tecnica": () => import("./AssistenciaTecnica-DzSBXrx0.mjs"),
	"/assistencia-premium": () => import("./AssistenciaPremium-DGVhKJSA.mjs"),
	"/cidades-atendidas": () => import("./CidadesAtendidas-seHje8cR.mjs"),
	"/bairros-atendidos": () => import("./BairrosAtendidos-C4gOKbrm.mjs"),
	"/blog": () => import("./Blog-DMWIMz5s.mjs"),
	"/contato": () => import("./Contato-Cvl1l2xH.mjs"),
	"/garantias": () => import("./Garantias-CQJnnl9d.mjs"),
	"/precos": () => import("./Precos-DI7Q45D_.mjs"),
	"/tabela-de-precos": () => import("./TabelaPrecos-CTQkeCHk.mjs"),
	"/comunidade": () => import("./Comunidade-BPw3HTsh.mjs"),
	"/facilities": () => import("./Facilities-CdWofJSX.mjs"),
	"/facilities/abrir-chamado": () => import("./B2BIntake-23chScYV.mjs"),
	"/curitiba": () => import("./Curitiba-BH7RpYOj.mjs"),
	"/sao-jose-dos-pinhais": () => import("./SaoJoseDosPinhais-DNHdtF4l.mjs"),
	"/pinhais": () => import("./Pinhais-DbPSGnnc.mjs"),
	"/colombo": () => import("./Colombo-CJgl1DL9.mjs"),
	"/araucaria": () => import("./Araucaria-BZBlufxF.mjs"),
	"/campo-largo": () => import("./CampoLargo-DQ9g2ynN.mjs")
};
/** Matchers de prefixo para rotas din\u00e2micas. Primeiro match vence. */
var PREFIX = [
	[/^\/blog\//, () => import("./BlogPost-DNsPlzrJ.mjs")],
	[/^\/hidraulica\//, () => import("./HidraulicaLocal-DFIFjrA-.mjs")],
	[/^\/interfones\//, () => import("./InterfonesLocal-BZ0VLpw1.mjs")],
	[/^\/facilities\//, () => import("./Facilities-CdWofJSX.mjs")],
	[/^\/local\//, () => import("./BairroServicoPage-CT_Q_O_v.mjs")],
	[/^\/tecnicos\//, () => import("./TecnicosBairro-H1lFfhcc.mjs")],
	[/^\/construcao\//, () => import("./ConstrucaoCategoria-Bi6_wLsB.mjs")],
	[/^\/eletronicos\//, () => import("./EletronicosCategoria-CuDbBJb7.mjs")],
	[/^\/premium\//, () => import("./ReparoMacBookCuritiba-CWTBJcda.mjs")]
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
