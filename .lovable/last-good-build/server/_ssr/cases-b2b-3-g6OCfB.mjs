import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { In as ClipboardList, Ot as MapPin, P as ShieldCheck, Qn as Camera, cn as Funnel, vr as ArrowRight } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as CASES_PREDIAIS } from "./casesPrediais-B2OspsWL.mjs";
import { i as SEGMENT_LABEL, n as CASE_SEGMENTS, r as CASE_SERVICES, t as CASE_BAIRROS } from "./casesByService-CsOLQB3U.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cases-b2b-DktSGcPo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/cases-b2b`;
var SCHEMA = {
	"@context": "https://schema.org",
	"@type": "CollectionPage",
	name: "Cases B2B Mestre dos Serviços — Condomínios, Imobiliárias e Alto Padrão",
	url: URL,
	hasPart: CASES_PREDIAIS.map((c) => ({
		"@type": "CreativeWork",
		name: c.titulo,
		url: `${SITE}/facilities/cases/${c.slug}`
	}))
};
var CasosB2B = () => {
	const [segment, setSegment] = (0, import_react.useState)("all");
	const [bairro, setBairro] = (0, import_react.useState)("all");
	const [service, setService] = (0, import_react.useState)("all");
	const items = (0, import_react.useMemo)(() => CASES_PREDIAIS.filter((c) => {
		if (segment !== "all" && c.segmento !== segment) return false;
		if (bairro !== "all" && `${c.bairro} — ${c.cidade}` !== bairro) return false;
		if (service !== "all" && !c.servicosRelacionados.some((s) => s.to === service)) return false;
		return true;
	}), [
		segment,
		bairro,
		service
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Cases B2B Anonimizados | Condomínios, Imobiliárias e Alto Padrão — Curitiba e SJP" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Cases B2B reais (anonimizados por bairro e tipo de ativo) de manutenção predial, PMOC, impermeabilização e reforma alto padrão em Curitiba e São José dos Pinhais. Filtre por segmento e abra um chamado pré-preenchido."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "cases b2b curitiba, manutenção predial condomínio, imobiliária reforma curitiba, alto padrão ecoville, PMOC cases"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Cases B2B Mestre dos Serviços — Condomínios e Imobiliárias"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(SCHEMA)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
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
									children: "Cases B2B — anonimizados por bairro e tipo de ativo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/85 text-lg mb-5",
									children: [
										"Histórias reais de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "condomínios" }),
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "imobiliárias" }),
										" e residências",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "alto padrão" }),
										" em Curitiba e São José dos Pinhais. Cada case já carrega o",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " escopo" }),
										", a ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "garantia" }),
										" entregue e o botão de abertura de chamado pré-preenchido."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
										segment: "condominio",
										label: "Quero um case como estes",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-background border-b border-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-5xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-foreground/70",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4" }), " Filtros:"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setSegment("all"),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${segment === "all" ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground/70 hover:border-primary/40"}`,
											children: "Todos os segmentos"
										}), CASE_SEGMENTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setSegment(s),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${segment === s ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground/70 hover:border-primary/40"}`,
											children: SEGMENT_LABEL[s]
										}, s))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setBairro("all"),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${bairro === "all" ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card border-border text-foreground/70 hover:border-secondary/40"}`,
											children: "Todos os bairros"
										}), CASE_BAIRROS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setBairro(b),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${bairro === b ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card border-border text-foreground/70 hover:border-secondary/40"}`,
											children: b
										}, b))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setService("all"),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${service === "all" ? "bg-accent text-accent-foreground border-accent" : "bg-card border-border text-foreground/70 hover:border-accent/40"}`,
											children: "Todos os serviços"
										}), CASE_SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setService(s.to),
											className: `px-3 py-1 rounded-full border text-xs font-semibold transition ${service === s.to ? "bg-accent text-accent-foreground border-accent" : "bg-card border-border text-foreground/70 hover:border-accent/40"}`,
											children: s.label
										}, s.to))]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-6xl",
							children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-foreground/65",
								children: "Nenhum case com esses filtros — ajuste o segmento, bairro ou serviço acima."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid md:grid-cols-2 lg:grid-cols-3 gap-5",
								children: items.map((c) => {
									const segmentFunnel = c.segmento === "alto_padrao" ? "alto_padrao" : c.segmento === "imobiliaria" ? "imobiliaria" : "condominio";
									const funnelHref = `/facilities/abrir-chamado?${new URLSearchParams({
										segment: segmentFunnel,
										city: `${c.bairro}, ${c.cidade}`,
										fromCase: c.slug,
										service: c.servicosRelacionados[0]?.label ?? "",
										scroll: "1"
									}).toString()}`;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border border-border/60 bg-card p-5 flex flex-col hover:shadow-md transition",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 text-xs text-foreground/65 mb-2",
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
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
															" ",
															c.garantiaAnos,
															" anos"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "inline-flex items-center gap-1",
														children: SEGMENT_LABEL[c.segmento]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-base md:text-lg font-bold text-foreground leading-snug mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: `/facilities/cases/${c.slug}`,
													className: "hover:text-primary",
													children: c.titulo
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-foreground/70 mb-3 line-clamp-3",
												children: c.resumo
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-foreground/65 mb-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-foreground/80",
														children: "Serviços:"
													}),
													" ",
													c.servicosRelacionados.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
														to: s.to,
														className: "underline text-primary",
														children: s.label
													}), i < c.servicosRelacionados.length - 1 ? " · " : ""] }, s.to))
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-auto flex flex-col gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													asChild: true,
													variant: "hero",
													size: "sm",
													className: "gap-1",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
														to: funnelHref,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "h-4 w-4" }), " Abrir chamado com base neste case"]
													})
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
													to: `/facilities/cases/${c.slug}`,
													className: "inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline self-start",
													children: ["Ver case completo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
												})]
											})
										]
									}, c.slug);
								})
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
									children: "Tem um cenário parecido?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/85 mb-5",
									children: "Abra um chamado B2B e seguimos pelo WhatsApp dedicado com SLA e protocolo."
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = CasosB2B;
//#endregion
export { SplitComponent as component };
