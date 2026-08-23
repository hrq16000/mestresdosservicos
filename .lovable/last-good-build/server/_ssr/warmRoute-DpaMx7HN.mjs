//#region node_modules/.nitro/vite/services/ssr/assets/warmRoute-DpaMx7HN.js
/**
* Registry de rotas conhecidas. Para 400+ rotas n\u00e3o vale a pena listar todas;
* mapeamos as mais trafegadas + matchers de prefixo (din\u00e2micas).
*/
var EXACT = {
	"/": () => import("./Index-BexIeZSP.mjs"),
	"/index": () => import("./Index-BexIeZSP.mjs"),
	"/servicos": () => import("./Servicos-S4MObxq0.mjs"),
	"/eletrica": () => import("./Eletrica-BkneEKF0.mjs"),
	"/hidraulica": () => import("./Hidraulica-C-vcxZ6y.mjs"),
	"/pintura": () => import("./Pintura-BEJ0yybC.mjs"),
	"/marido-de-aluguel": () => import("./MaridoDeAluguel-BrVBdJDq.mjs"),
	"/informatica": () => import("./Informatica-Bh2ekeGT.mjs"),
	"/cftv": () => import("./CFTV-BXqTGCrz.mjs"),
	"/fechaduras": () => import("./Fechaduras-Bhk0KkJ7.mjs"),
	"/guincho": () => import("./Guincho-DJGFamIF.mjs"),
	"/ar-condicionado": () => import("./ArCondicionado-BnV6CRcU.mjs"),
	"/drywall": () => import("./Drywall-Dl14Trm4.mjs"),
	"/interfones": () => import("./Interfones-DJgpetY6.mjs"),
	"/assistencia-tecnica": () => import("./AssistenciaTecnica-DET59b9S.mjs"),
	"/assistencia-premium": () => import("./AssistenciaPremium-C1oUYF0M.mjs"),
	"/cidades-atendidas": () => import("./CidadesAtendidas-BmuzeiJl.mjs"),
	"/bairros-atendidos": () => import("./BairrosAtendidos-IKO6JUWY.mjs"),
	"/blog": () => import("./Blog-C-0FAr6g.mjs"),
	"/contato": () => import("./Contato-cIg2kat5.mjs"),
	"/garantias": () => import("./Garantias-CRJ6S-7R.mjs"),
	"/precos": () => import("./Precos-CGTJvqiH.mjs"),
	"/tabela-de-precos": () => import("./TabelaPrecos-CTtd9DXG.mjs"),
	"/comunidade": () => import("./Comunidade-BPw3HTsh.mjs"),
	"/facilities": () => import("./Facilities-U92gh8r2.mjs"),
	"/facilities/abrir-chamado": () => import("./B2BIntake-EYMdmjtl.mjs"),
	"/curitiba": () => import("./Curitiba-DSFCZKFN.mjs"),
	"/sao-jose-dos-pinhais": () => import("./SaoJoseDosPinhais-BMODk-ZF.mjs"),
	"/pinhais": () => import("./Pinhais-B4Y_vqQ4.mjs"),
	"/colombo": () => import("./Colombo-DtqxcfB5.mjs"),
	"/araucaria": () => import("./Araucaria-CeiKSjNK.mjs"),
	"/campo-largo": () => import("./CampoLargo-Dcwbuuzf.mjs")
};
/** Matchers de prefixo para rotas din\u00e2micas. Primeiro match vence. */
var PREFIX = [
	[/^\/blog\//, () => import("./BlogPost-B9t8EhaJ.mjs")],
	[/^\/hidraulica\//, () => import("./HidraulicaLocal-DvzK3Y0J.mjs")],
	[/^\/interfones\//, () => import("./InterfonesLocal-CtlDN7qF.mjs")],
	[/^\/facilities\//, () => import("./Facilities-U92gh8r2.mjs")],
	[/^\/local\//, () => import("./BairroServicoPage-mjAmd6d1.mjs")],
	[/^\/tecnicos\//, () => import("./TecnicosBairro-CUUW5g3b.mjs")],
	[/^\/construcao\//, () => import("./ConstrucaoCategoria-B9OpozwL.mjs")],
	[/^\/eletronicos\//, () => import("./EletronicosCategoria-DkkYJSza.mjs")],
	[/^\/premium\//, () => import("./ReparoMacBookCuritiba-B2JPzXuI.mjs")]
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
