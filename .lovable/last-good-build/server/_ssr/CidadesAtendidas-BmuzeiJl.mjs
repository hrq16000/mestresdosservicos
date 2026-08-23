import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Ot as MapPin, V as Search, Yn as Check, l as Wallet } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { a as buildCidadesBreadcrumb, c as buildCidadesItemList, o as buildCidadesFaqSchema, s as buildCidadesFaqs } from "./locationSchemas-DgDQuqXh.mjs";
import { t as CIDADES_ATENDIDAS } from "./cidadesAtendidas-BFowu50A.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CidadesAtendidas-DtpjSZg_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CITIES = CIDADES_ATENDIDAS;
var openQuiz = (cityName, placement) => {
	if (typeof window === "undefined") return;
	trackClick({
		event: "agendar_whatsapp_click",
		category: "conversion",
		label: cityName,
		placement,
		surface: "cidades_atendidas",
		city: cityName
	});
	window.dispatchEvent(new CustomEvent("mds-open-quiz"));
};
var CHIPS = [
	"Todas",
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo"
];
var CidadesAtendidas = () => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [activeChip, setActiveChip] = (0, import_react.useState)("Todas");
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return CITIES.filter((c) => {
			if (activeChip !== "Todas" && c.name !== activeChip) return false;
			if (!q) return true;
			return c.name.toLowerCase().includes(q) || c.topNeighborhoods.some((b) => b.toLowerCase().includes(q));
		});
	}, [query, activeChip]);
	const canonical = "https://www.mestredosservicos.com.br/cidades-atendidas";
	const itemListSchema = buildCidadesItemList(CITIES);
	const breadcrumbSchema = buildCidadesBreadcrumb();
	const allFaqs = buildCidadesFaqs(CITIES);
	const faqSchema = buildCidadesFaqSchema(CITIES);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Cidades Atendidas em Curitiba e Região | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Veja todas as cidades atendidas pelo Mestre dos Serviços: Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Eletricista, encanador, marido de aluguel, TI e CFTV a partir de R$ 99,99 — orçamento grátis pelo WhatsApp."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "keywords",
					content: "cidades atendidas curitiba, mestre dos serviços, eletricista são josé dos pinhais, encanador pinhais, marido de aluguel colombo, técnico curitiba e região"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: canonical
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Cidades atendidas — Curitiba e Região Metropolitana"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: "Atendimento técnico em 7 cidades do PR. Orçamento grátis pelo WhatsApp."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: canonical
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:type",
					content: "website"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(itemListSchema)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(breadcrumbSchema)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqSchema)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-5xl font-bold mb-3",
								children: "Cidades atendidas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/90 text-lg max-w-2xl mx-auto",
								children: [
									"Atendimento técnico em Curitiba e toda a Região Metropolitana — serviços a partir de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
									" com orçamento grátis pelo WhatsApp."
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-muted/40 border-b border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "city-search",
									className: "sr-only",
									children: "Buscar cidade ou bairro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "city-search",
										type: "search",
										value: query,
										onChange: (e) => setQuery(e.target.value),
										placeholder: "Buscar cidade ou bairro (ex.: Batel, Afonso Pena, Colombo)…",
										className: "pl-10 h-12 text-base"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex flex-wrap gap-2 justify-center",
									role: "tablist",
									"aria-label": "Filtrar por cidade",
									children: CHIPS.map((chip) => {
										const active = chip === activeChip;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": active,
											onClick: () => setActiveChip(chip),
											className: `px-3 py-1.5 rounded-full text-sm border transition focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"}`,
											children: chip
										}, chip);
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-foreground/60",
								children: "Nenhuma cidade encontrada para essa busca."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-6 md:grid-cols-2 max-w-6xl mx-auto",
								children: filtered.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
											className: "flex items-start gap-3 mb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
												className: "w-6 h-6 text-primary mt-1 shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-xl md:text-2xl font-bold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
													to: c.href,
													className: "hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded",
													children: [
														c.name,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-foreground/50 text-base font-normal",
															children: ["/ ", c.state]
														})
													]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-foreground/60 text-sm",
												children: c.population
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-foreground/80 text-sm leading-relaxed mb-4",
											children: c.seo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "text-xs text-foreground/70 mb-4 space-y-1",
											children: c.highlights.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "w-3.5 h-3.5 text-primary mt-0.5 shrink-0",
													"aria-hidden": "true"
												}), h]
											}, h))
										}),
										c.topNeighborhoods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-foreground/60 mb-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Bairros:" }),
												" ",
												c.topNeighborhoods.join(" · ")
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2 text-xs mb-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-md bg-muted/60 p-2 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
														className: "w-4 h-4 mx-auto text-primary",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block mt-1",
														children: "Orçamento grátis"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-md bg-muted/60 p-2 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
														className: "w-4 h-4 mx-auto text-primary",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block mt-1",
														children: "Visita R$ 99,99"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-md bg-muted/60 p-2 text-center",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														className: "w-4 h-4 mx-auto text-primary",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block mt-1",
														children: "Até 30 min"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-auto flex flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												onClick: () => openQuiz(c.name, "city_card"),
												className: "bg-primary hover:bg-primary/90 text-primary-foreground min-h-11",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
													className: "w-4 h-4 mr-2",
													"aria-hidden": "true"
												}), "Agendar via WhatsApp"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												asChild: true,
												variant: "outline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
													to: c.href,
													"aria-label": `Abrir página da cidade de ${c.name}`,
													children: ["Ver página de ", c.name]
												})
											})]
										})
									]
								}, c.slug))
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/20",
						"aria-labelledby": "faq-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "faq-title",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
								children: "Perguntas frequentes por cidade"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: allFaqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "rounded-lg border border-border bg-card p-4 group open:shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer font-medium text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-foreground/75 leading-relaxed",
										children: f.a
									})]
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-3",
								children: "Por que escolher o Mestre dos Serviços"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground/75 text-sm md:text-base",
								children: "Equipe própria desde 1999, atuando em Curitiba e Região Metropolitana com nota fiscal, garantia mínima de 90 dias e atendimento no mesmo dia para emergências. Solicite seu orçamento sem custo pelo WhatsApp — a visita técnica é abatida 100% do valor final quando o serviço é aprovado."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/cidades-atendidas" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { CidadesAtendidas as default };
