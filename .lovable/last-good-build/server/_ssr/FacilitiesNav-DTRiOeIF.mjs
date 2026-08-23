import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Bn as CircleQuestionMark, En as Droplet, In as ClipboardList, Ot as MapPin, P as ShieldCheck, Qn as Camera, Yt as House, _t as Monitor, ar as Building2, cr as BookOpen, k as Sparkles, r as Wrench, sr as Briefcase, t as Zap, ut as PaintRoller, xr as Armchair } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FacilitiesNav-DTRiOeIF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var REGISTRY = {
	"/facilities": () => import("./Facilities-C2H71zNd.mjs"),
	"/facilities/o-que-e-facilities": () => import("./OQueEFacilities-CgSWwjcO.mjs"),
	"/facilities/manutencao-predial-curitiba": () => import("./ManutencaoPredialCuritiba-CYgfpvcn.mjs"),
	"/facilities/zeladoria-predial-curitiba": () => import("./ZeladoriaPredialCuritiba-B9ZJUnH7.mjs"),
	"/facilities/condominios": () => import("./FacilitiesCondominios-K5sUYDT0.mjs"),
	"/facilities/imobiliarias": () => import("./FacilitiesImobiliarias-hAMLJswg.mjs"),
	"/facilities/alto-padrao": () => import("./FacilitiesAltoPadrao-BiJ9g0T6.mjs"),
	"/facilities/abrir-chamado": () => import("./B2BIntake-CBZCjpGE.mjs"),
	"/facilities/cases": () => import("./CasosPrediais-EFuZulaJ.mjs"),
	"/facilities/checklist-pmoc": () => import("./LeadMagnetPMOC-BR5dvT4e.mjs"),
	"/facilities/garantia-15-anos": () => import("./Garantia15Anos-Ral8T2CS.mjs"),
	"/facilities/garantia-30-anos": () => import("./Garantia30Anos-Dd_VPX7m.mjs"),
	"/garantias": () => import("./Garantias-whjw4udJ.mjs"),
	"/eletrica": () => import("./Eletrica-C6-b0Sf0.mjs"),
	"/hidraulica": () => import("./Hidraulica-Cn1-wsFj.mjs"),
	"/marido-de-aluguel": () => import("./MaridoDeAluguel-GyIPPaBD.mjs"),
	"/pintura": () => import("./Pintura-BGkEDtV7.mjs"),
	"/informatica": () => import("./Informatica-CtWKSFX7.mjs"),
	"/cftv": () => import("./CFTV-CkUim3F1.mjs"),
	"/assistencia-premium": () => import("./AssistenciaPremium-CepPXLGU.mjs"),
	"/cidades-atendidas": () => import("./CidadesAtendidas-Bw7uilYC.mjs"),
	"/bairros-atendidos": () => import("./BairrosAtendidos-lyUyp1W1.mjs"),
	"/blog": () => import("./Blog-DdgC1wuW.mjs"),
	"/contato": () => import("./Contato-CYuUw18O.mjs")
};
var prefetched = /* @__PURE__ */ new Set();
/** Aquece o chunk da rota (no-op se já feito ou se a rota não está no registry). */
function prefetchRoute(path) {
	if (prefetched.has(path)) return;
	const importer = REGISTRY[path];
	if (!importer) return;
	prefetched.add(path);
	(typeof window !== "undefined" && window.requestIdleCallback || ((cb) => setTimeout(cb, 200)))(() => {
		importer().catch(() => prefetched.delete(path));
	});
}
var FACILITIES = [
	{
		to: "/facilities",
		label: "Facilities (B2B)",
		desc: "Manutenção predial, PMOC e gestão de serviços",
		Icon: Briefcase
	},
	{
		to: "/facilities/o-que-e-facilities",
		label: "O que é Facilities",
		desc: "Guia 2026: hard, soft, contrato e garantias",
		Icon: CircleQuestionMark
	},
	{
		to: "/facilities/manutencao-predial-curitiba",
		label: "Manutenção predial Curitiba",
		desc: "Corretiva, preventiva e preditiva",
		Icon: Wrench
	},
	{
		to: "/facilities/zeladoria-predial-curitiba",
		label: "Zeladoria predial",
		desc: "Rotina, pequenos reparos e relatório",
		Icon: Sparkles
	},
	{
		to: "/facilities/condominios",
		label: "Condomínios",
		desc: "Síndicos, PMOC, plantão 24h e laudos",
		Icon: Building2
	},
	{
		to: "/facilities/imobiliarias",
		label: "Imobiliárias",
		desc: "Vistoria, reparos e chave em mãos",
		Icon: Briefcase
	},
	{
		to: "/facilities/alto-padrao",
		label: "Alto padrão",
		desc: "Premium, sigilo e garantia estendida",
		Icon: House
	},
	{
		to: "/facilities/abrir-chamado",
		label: "Abrir chamado B2B",
		desc: "Funil estilo ticket: escopo, urgência e protocolo",
		Icon: ClipboardList
	},
	{
		to: "/facilities/cases",
		label: "Cases (antes/depois)",
		desc: "Casos reais em Curitiba e São José dos Pinhais",
		Icon: Camera
	},
	{
		to: "/facilities/checklist-pmoc",
		label: "Checklist PMOC",
		desc: "Pré-cadastro para receber no lançamento",
		Icon: ClipboardList
	},
	{
		to: "/facilities/garantia-15-anos",
		label: "Garantia 15 anos",
		desc: "Impermeabilização NBR 15575 — escopo e critérios",
		Icon: ShieldCheck
	},
	{
		to: "/facilities/garantia-30-anos",
		label: "Garantia 30 anos",
		desc: "Estrutural via engenheiro CREA-PR + ART",
		Icon: ShieldCheck
	},
	{
		to: "/garantias",
		label: "Garantias 1–30 anos",
		desc: "Tabela CDC + NBR 15575 por categoria",
		Icon: ShieldCheck
	},
	{
		to: "/eletrica",
		label: "Eletricista",
		desc: "Disjuntores, tomadas, quadros e emergência 24h",
		Icon: Zap
	},
	{
		to: "/hidraulica",
		label: "Hidráulica",
		desc: "Vazamentos, desentupimento, caixas d'água",
		Icon: Droplet
	},
	{
		to: "/marido-de-aluguel",
		label: "Marido de aluguel",
		desc: "Pequenos reparos e manutenção residencial",
		Icon: Wrench
	},
	{
		to: "/pintura",
		label: "Pintura",
		desc: "Internas, externas e retoques",
		Icon: PaintRoller
	},
	{
		to: "/informatica",
		label: "Informática / TI",
		desc: "Computadores, redes, suporte empresarial",
		Icon: Monitor
	},
	{
		to: "/cftv",
		label: "CFTV / Câmeras",
		desc: "Instalação e manutenção de câmeras de segurança",
		Icon: Camera
	},
	{
		to: "/montagem-moveis",
		label: "Montagem de móveis",
		desc: "Guarda-roupas, camas, planejados",
		Icon: Armchair
	},
	{
		to: "/assistencia-premium",
		label: "Assistência Premium",
		desc: "Reparos avançados de Apple e GPUs",
		Icon: Sparkles
	},
	{
		to: "/cidades-atendidas",
		label: "Cidades atendidas",
		desc: "Curitiba, SJP, Pinhais, Colombo, Araucária…",
		Icon: MapPin
	},
	{
		to: "/bairros-atendidos",
		label: "Bairros atendidos",
		desc: "Mais de 100 bairros da RMC",
		Icon: Building2
	},
	{
		to: "/blog",
		label: "Blog técnico",
		desc: "Guias, dicas e tutoriais",
		Icon: BookOpen
	},
	{
		to: "/contato",
		label: "FAQ e contato",
		desc: "Tire dúvidas e fale com a equipe",
		Icon: CircleQuestionMark
	}
];
var FacilitiesNav = ({ currentPath, title = "Explore todos os serviços e atendimentos", subtitle = "Navegue rapidamente entre nossos pilares, cidades e bairros — tudo conectado para você encontrar o atendimento certo em segundos." }) => {
	const items = FACILITIES.filter((f) => f.to !== currentPath);
	const containerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (typeof IntersectionObserver === "undefined" || !containerRef.current) return;
		const root = containerRef.current;
		const obs = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const path = entry.target.dataset.prefetch;
				if (path) prefetchRoute(path);
			}
		}, { rootMargin: "200px" });
		root.querySelectorAll("[data-prefetch]").forEach((el) => obs.observe(el));
		return () => obs.disconnect();
	}, [items.length]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: containerRef,
		className: "py-12 bg-background border-t border-border/60",
		"aria-labelledby": "facilities-nav-title",
		id: "facilities-nav",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "text-center max-w-2xl mx-auto mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "facilities-nav-title",
					className: "font-display text-2xl md:text-3xl font-bold mb-2",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm md:text-base text-foreground/70",
					children: subtitle
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Mapa de serviços, cidades e atendimentos",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3",
					role: "list",
					children: items.map(({ to, label, desc, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to,
						"data-prefetch": to,
						onMouseEnter: () => prefetchRoute(to),
						onFocus: () => prefetchRoute(to),
						onTouchStart: () => prefetchRoute(to),
						"aria-label": `${label} — ${desc}`,
						className: "group flex h-full flex-col gap-1 rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex w-8 h-8 items-center justify-center rounded-lg bg-secondary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "w-4 h-4",
									"aria-hidden": true
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground group-hover:text-primary transition-colors",
								children: label
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-foreground/65 leading-snug",
							children: desc
						})]
					}) }, to))
				})
			})]
		})
	});
};
//#endregion
export { prefetchRoute as n, FacilitiesNav as t };
