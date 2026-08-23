//#region node_modules/.nitro/vite/services/ssr/assets/warmRoute-BxWv2D1C.js
/**
* Registry de rotas conhecidas. Para 400+ rotas n\u00e3o vale a pena listar todas;
* mapeamos as mais trafegadas + matchers de prefixo (din\u00e2micas).
*/
var EXACT = {
	"/": () => import("./Index-B_-kGqwm.mjs"),
	"/index": () => import("./Index-B_-kGqwm.mjs"),
	"/servicos": () => import("./Servicos-D2kczp-u.mjs"),
	"/eletrica": () => import("./Eletrica-CsPVK28Q.mjs"),
	"/hidraulica": () => import("./Hidraulica-Bnw6Gb1F.mjs"),
	"/pintura": () => import("./Pintura-fAjNE5xe.mjs"),
	"/marido-de-aluguel": () => import("./MaridoDeAluguel-DbuhnxvE.mjs"),
	"/informatica": () => import("./Informatica-CL0q28a8.mjs"),
	"/cftv": () => import("./CFTV-CqbRsljI.mjs"),
	"/fechaduras": () => import("./Fechaduras-z2i_Fzs5.mjs"),
	"/guincho": () => import("./Guincho-DUFC3rEC.mjs"),
	"/ar-condicionado": () => import("./ArCondicionado-B_Ah1N4j.mjs"),
	"/drywall": () => import("./Drywall-TdQ1YxhB.mjs"),
	"/interfones": () => import("./Interfones-DrWEwbJc.mjs"),
	"/assistencia-tecnica": () => import("./AssistenciaTecnica-19F_rxvp.mjs"),
	"/assistencia-premium": () => import("./AssistenciaPremium-DGn5nafV.mjs"),
	"/cidades-atendidas": () => import("./CidadesAtendidas-DtpjSZg_.mjs"),
	"/bairros-atendidos": () => import("./BairrosAtendidos-CAfkx5Yy.mjs"),
	"/blog": () => import("./Blog-CAeZAOxL.mjs"),
	"/contato": () => import("./Contato-VYresqf1.mjs"),
	"/garantias": () => import("./Garantias-BwQOnsrU.mjs"),
	"/precos": () => import("./Precos-CBJYsWzp.mjs"),
	"/tabela-de-precos": () => import("./TabelaPrecos-CQ1bcKCS.mjs"),
	"/comunidade": () => import("./Comunidade-CnxInJhz.mjs"),
	"/facilities": () => import("./Facilities-CZssBySA.mjs"),
	"/facilities/abrir-chamado": () => import("./B2BIntake-CBGpAEt_.mjs"),
	"/curitiba": () => import("./Curitiba-B38Q5Ubc.mjs"),
	"/sao-jose-dos-pinhais": () => import("./SaoJoseDosPinhais-DcPipD-c.mjs"),
	"/pinhais": () => import("./Pinhais-CtKpxxID.mjs"),
	"/colombo": () => import("./Colombo-C3NHSe3g.mjs"),
	"/araucaria": () => import("./Araucaria-DCoT4uIf.mjs"),
	"/campo-largo": () => import("./CampoLargo-Bk540Puy.mjs")
};
/** Matchers de prefixo para rotas din\u00e2micas. Primeiro match vence. */
var PREFIX = [
	[/^\/blog\//, () => import("./BlogPost-CkSRsq23.mjs")],
	[/^\/hidraulica\//, () => import("./HidraulicaLocal-BJZkou7o.mjs")],
	[/^\/interfones\//, () => import("./InterfonesLocal-DRI4JMkt.mjs")],
	[/^\/facilities\//, () => import("./Facilities-CZssBySA.mjs")],
	[/^\/local\//, () => import("./BairroServicoPage-C44AWk7V.mjs")],
	[/^\/tecnicos\//, () => import("./TecnicosBairro-BDF8ddCB.mjs")],
	[/^\/construcao\//, () => import("./ConstrucaoCategoria-BSeSv-Nw.mjs")],
	[/^\/eletronicos\//, () => import("./EletronicosCategoria-DSRXOanN.mjs")],
	[/^\/premium\//, () => import("./ReparoMacBookCuritiba-BOZ474Gd.mjs")]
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
