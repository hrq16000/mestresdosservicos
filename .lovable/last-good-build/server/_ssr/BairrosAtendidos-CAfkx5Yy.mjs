import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ot as MapPin, V as Search } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { i as buildBairrosItemList, l as dedupedBairros, n as buildBairrosBreadcrumb, r as buildBairrosFaqSchema, t as BAIRROS_FAQS } from "./locationSchemas-DgDQuqXh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BairrosAtendidos-CAfkx5Yy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHIPS = [
	"Todas",
	"Curitiba",
	"São José dos Pinhais",
	"Pinhais",
	"Colombo",
	"Araucária",
	"Campo Largo",
	"Piraquara"
];
var openQuiz = (placement, city, neighborhood) => {
	if (typeof window === "undefined") return;
	trackClick({
		event: "agendar_whatsapp_click",
		category: "conversion",
		label: neighborhood ? `${neighborhood} - ${city}` : city ?? "geral",
		placement,
		surface: "bairros_atendidos",
		city,
		neighborhood
	});
	window.dispatchEvent(new CustomEvent("mds-open-quiz"));
};
var allBairros = dedupedBairros;
var BairrosAtendidos = () => {
	const [query, setQuery] = (0, import_react.useState)("");
	const [activeChip, setActiveChip] = (0, import_react.useState)("Todas");
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return allBairros.filter((b) => {
			if (activeChip !== "Todas" && b.cidade !== activeChip) return false;
			if (!q) return true;
			return b.bairro.toLowerCase().includes(q) || b.cidade.toLowerCase().includes(q);
		});
	}, [query, activeChip]);
	const grouped = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const b of filtered) {
			const list = map.get(b.cidade) ?? [];
			list.push(b);
			map.set(b.cidade, list);
		}
		return [...map.entries()].sort(([a], [c]) => a.localeCompare(c, "pt-BR"));
	}, [filtered]);
	const canonical = "https://www.mestredosservicos.com.br/bairros-atendidos";
	const itemListSchema = buildBairrosItemList(allBairros);
	const breadcrumbSchema = buildBairrosBreadcrumb();
	const faqs = BAIRROS_FAQS;
	const faqSchema = buildBairrosFaqSchema();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Bairros Atendidos em Curitiba, SJP e Pinhais | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: `Lista completa de bairros atendidos pelo Mestre dos Serviços em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo (${allBairros.length}+ bairros). Eletricista, encanador, marido de aluguel, TI e CFTV a partir de R$ 99,99 — orçamento grátis pelo WhatsApp.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "keywords",
					content: "bairros atendidos curitiba, bairros são josé dos pinhais, eletricista bairro, encanador bairro, marido de aluguel bairro, técnico curitiba e região"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: canonical
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Bairros atendidos — Curitiba e Região"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: `${allBairros.length}+ bairros cobertos. Orçamento grátis pelo WhatsApp.`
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
								children: "Bairros atendidos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/90 text-lg max-w-2xl mx-auto",
								children: [
									allBairros.length,
									"+ bairros em Curitiba e Região — atendimento técnico a partir de ",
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
									htmlFor: "bairro-search",
									className: "sr-only",
									children: "Buscar bairro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										className: "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "bairro-search",
										type: "search",
										value: query,
										onChange: (e) => setQuery(e.target.value),
										placeholder: "Buscar bairro (ex.: Batel, Centro, Afonso Pena)…",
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
							className: "container max-w-6xl",
							children: grouped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-foreground/60",
								children: "Nenhum bairro encontrado."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-10",
								children: grouped.map(([cidade, lista]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									"aria-labelledby": `cidade-${cidade}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-3 flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											id: `cidade-${cidade}`,
											className: "font-display text-xl md:text-2xl font-bold flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
													className: "w-5 h-5 text-primary",
													"aria-hidden": "true"
												}),
												cidade,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-foreground/50 text-sm font-normal",
													children: [
														"(",
														lista.length,
														" bairros)"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											size: "sm",
											onClick: () => openQuiz("city_section", cidade),
											className: "bg-primary hover:bg-primary/90 text-primary-foreground min-h-11",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
												className: "w-4 h-4 mr-1",
												"aria-hidden": "true"
											}), "Agendar via WhatsApp"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "grid gap-1.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-sm",
										children: lista.slice().sort((a, b) => a.bairro.localeCompare(b.bairro, "pt-BR")).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: `/${b.citySlug}`,
											className: "block px-3 py-2 rounded-md border border-border bg-card hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
											children: b.bairro
										}) }, `${b.citySlug}-${b.bairroSlug}`))
									})]
								}, cidade))
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/20",
						"aria-labelledby": "bairros-faq-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "bairros-faq-title",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
								children: "Perguntas frequentes — atendimento por bairro"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "rounded-lg border border-border bg-card p-4 open:shadow-sm",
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
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-3",
									children: "Atendimento em todo seu bairro"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/75 text-sm md:text-base mb-4",
									children: [
										"Eletricista, encanador, marido de aluguel, pintor, suporte de TI e CFTV em mais de ",
										allBairros.length,
										" bairros de Curitiba e Região. Orçamento grátis pelo WhatsApp, visita técnica R$ 99,99 (até 30 min) abatida 100% se o serviço for aprovado."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									onClick: () => openQuiz("final_cta"),
									className: "bg-primary hover:bg-primary/90 text-primary-foreground min-h-11",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
										className: "w-5 h-5 mr-2",
										"aria-hidden": "true"
									}), "Agendar via WhatsApp"]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/bairros-atendidos" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { BairrosAtendidos as default };
