import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Ot as MapPin, P as ShieldCheck, Qn as Camera, vr as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-D6kfhB0M.mjs";
import { t as CASES_PREDIAIS } from "./casesPrediais-B2OspsWL.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CasosPrediais-EFuZulaJ.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/cases";
var BREADCRUMB = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: SITE
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Facilities",
			item: `${SITE}/facilities`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Cases prediais",
			item: `${SITE}${PATH}`
		}
	]
};
var ITEMLIST = {
	"@context": "https://schema.org",
	"@type": "ItemList",
	itemListElement: CASES_PREDIAIS.map((c, i) => ({
		"@type": "ListItem",
		position: i + 1,
		url: `${SITE}/facilities/cases/${c.slug}`,
		name: c.titulo
	}))
};
var CasosPrediais = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Cases de Manutenção Predial em Curitiba e São José dos Pinhais | Mestre dos Serviços",
	description: "Cases reais (antes e depois) de manutenção predial, PMOC, impermeabilização, CFTV e reforma alto padrão em Curitiba e São José dos Pinhais. Veja escopo, prazo e garantia entregue ao síndico.",
	keywords: "cases manutenção predial curitiba, antes e depois condomínio, reforma cobertura alto padrão, PMOC SJP",
	schemas: [BREADCRUMB, ITEMLIST],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-8 w-8 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Cases de manutenção predial: antes e depois"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg mb-5",
						children: [
							"Histórias reais de condomínios, imobiliárias e residências alto padrão em",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " Curitiba" }),
							" e ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "São José dos Pinhais" }),
							". Escopo executado, prazo de obra e termo de garantia entregue ao síndico ou ao proprietário."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							label: "Quero uma proposta como esta",
							noticeClassName: "text-primary-foreground/70"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container max-w-6xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 gap-5",
					children: CASES_PREDIAIS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-border/60 bg-card p-6 hover:shadow-md transition",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
								className: "mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs text-foreground/70 mb-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
													" ",
													c.bairro,
													", ",
													c.cidade
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
													" ",
													c.duracaoDias,
													" dias"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
													" ",
													c.garantiaAnos,
													" anos"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg md:text-xl font-bold text-foreground mb-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: `/facilities/cases/${c.slug}`,
											className: "hover:text-primary",
											children: c.titulo
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground/70",
										children: c.resumo
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid sm:grid-cols-2 gap-3 mt-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-destructive mb-1",
										children: "Antes"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1 text-foreground/80",
										children: c.antes.slice(0, 2).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", a] }, a))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-secondary/40 bg-secondary/10 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-secondary mb-1",
										children: "Depois"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-1 text-foreground/80",
										children: c.depois.slice(0, 2).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", a] }, a))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/facilities/cases/${c.slug}`,
									className: "inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
									children: ["Ver case completo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								})
							})
						]
					}, c.slug))
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container text-center max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
						children: "Quer um case como estes no seu ativo?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "Receba uma proposta de manutenção predial sob medida no WhatsApp B2B."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							noticeClassName: "text-secondary-foreground/80"
						})
					})
				]
			})
		})
	]
});
//#endregion
export { CasosPrediais as default };
