import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1, t as Link$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { t as Button } from "./_ssr/button-CrpCI1CI.mjs";
import { Fn as Clock, In as ClipboardList, Ot as MapPin, Yn as Check, n as X, vr as ArrowRight } from "./_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./_ssr/FacilitiesPageShell-DhM-3Urk.mjs";
import { n as getCasoBySlug } from "./_ssr/casesPrediais-B2OspsWL.mjs";
import { t as B2BWhatsAppCTA } from "./_ssr/B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as GarantiaBadge } from "./_ssr/GarantiaBadge-C9dWpk2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DQs-1boI.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var CasoDetalhe = () => {
	const { slug = "" } = useParams();
	const caso = getCasoBySlug(slug);
	if (!caso) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/facilities/cases",
		replace: true
	});
	const path = `/facilities/cases/${caso.slug}`;
	const url = `${SITE}${path}`;
	const breadcrumb = {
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
				item: `${SITE}/facilities/cases`
			},
			{
				"@type": "ListItem",
				position: 4,
				name: caso.titulo,
				item: url
			}
		]
	};
	const article = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: caso.titulo,
		description: caso.resumo,
		mainEntityOfPage: url,
		author: {
			"@type": "Organization",
			name: "Mestre dos Serviços"
		},
		publisher: { "@id": `${SITE}/#organization` },
		about: caso.servicosRelacionados.map((s) => ({
			"@type": "Service",
			name: s.label,
			url: `${SITE}${s.to}`
		})),
		locationCreated: {
			"@type": "Place",
			name: `${caso.bairro}, ${caso.cidade}`
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
		path,
		title: `${caso.titulo} | Case Mestre dos Serviços`,
		description: caso.resumo,
		keywords: `case ${caso.cidade.toLowerCase()}, manutenção predial ${caso.bairro.toLowerCase()}, ${caso.segmento.replace("_", " ")} ${caso.cidade.toLowerCase()}`,
		schemas: [breadcrumb, article],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-hero py-12 md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "breadcrumb",
							className: "text-xs text-primary-foreground/70 mb-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities",
									className: "hover:underline",
									children: "Facilities"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-1",
									children: "/"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/cases",
									className: "hover:underline",
									children: "Cases"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-primary-foreground/80 mb-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
										" ",
										caso.bairro,
										", ",
										caso.cidade
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
										" ",
										caso.duracaoDias,
										" dias"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/20 text-secondary",
									children: caso.segmentoLabel
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl md:text-4xl font-bold text-primary-foreground mb-2",
							children: caso.titulo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/85 text-base md:text-lg",
							children: caso.resumo
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl grid md:grid-cols-2 gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-destructive/30 bg-destructive/5 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-lg font-bold text-destructive mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }), " Antes"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-foreground/85",
							children: caso.antes.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a })]
							}, a))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-secondary/40 bg-secondary/10 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-lg font-bold text-secondary mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5" }), " Depois"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-sm text-foreground/85",
							children: caso.depois.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a })]
							}, a))
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-muted/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl md:text-2xl font-bold text-center mb-5",
							children: "Garantia entregue"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center mb-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: caso.garantiaAnos,
								cobertura: caso.observacoes
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm text-foreground/65 max-w-2xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Importante:" }),
								" garantias estendidas (5, 15 ou 30 anos) são válidas ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "somente com contrato de manutenção preventiva" }),
								" contratado no mesmo escopo, conforme termo entregue ao gestor. ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/garantias",
									className: "underline text-primary",
									children: "Veja todas as regras."
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-background",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container max-w-4xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl md:text-2xl font-bold mb-4",
						children: "Serviços envolvidos neste case"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid sm:grid-cols-2 gap-3",
						children: caso.servicosRelacionados.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: s.to,
							className: "rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-primary" })]
						}, s.to))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-10 bg-secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container text-center max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-xl md:text-2xl font-bold text-secondary-foreground mb-3",
							children: [
								"Tem um cenário parecido em ",
								caso.cidade,
								"?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-secondary-foreground/85 mb-5",
							children: "Abra um chamado já pré-preenchido com base neste case (segmento, bairro e escopo) — geramos um protocolo e seguimos no WhatsApp B2B."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "hero",
								size: "lg",
								className: "gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/facilities/abrir-chamado?${new URLSearchParams({
										segment: caso.segmento === "alto_padrao" ? "alto_padrao" : caso.segmento === "imobiliaria" ? "imobiliaria" : "condominio",
										city: `${caso.bairro}, ${caso.cidade}`,
										fromCase: caso.slug,
										scroll: "1"
									}).toString()}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-5 w-5" }), " Abrir chamado com base neste case"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
								segment: caso.segmento === "alto_padrao" ? "alto_padrao" : caso.segmento === "imobiliaria" ? "imobiliaria" : "condominio",
								city: `${caso.bairro}, ${caso.cidade}`,
								noticeClassName: "text-secondary-foreground/80"
							})]
						})
					]
				})
			})
		]
	});
};
var SplitComponent = CasoDetalhe;
//#endregion
export { SplitComponent as component };
