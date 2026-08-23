import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { A as trackWhatsApp, k as trackSearch } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Ot as MapPin, T as Tag, V as Search, cn as Funnel, cr as BookOpen, r as Wrench } from "../_libs/lucide-react.mjs";
import { t as ARTICLES } from "./blogArticles-YEYIT_CP.mjs";
import { a as MACRO_NAV, r as Header, t as ALL_BRANDS, u as locations } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as WHATSAPP_NUMBER } from "./triagemMessage-BIMtbUni.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/buscar-CFVnk9SJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var URL = "https://www.mestredosservicos.com.br/buscar";
var SITE = "https://www.mestredosservicos.com.br";
var slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var buildIndex = () => {
	const out = [];
	MACRO_NAV.forEach((m) => {
		if (m.href) out.push({
			id: `macro-${m.key}`,
			label: m.label,
			href: m.href,
			group: "Serviços",
			hint: "Categoria",
			text: m.label
		});
		m.items.forEach((it) => out.push({
			id: `svc-${m.key}-${slugify(it.label)}`,
			label: it.label,
			href: it.href,
			group: "Serviços",
			hint: m.label,
			text: `${it.label} ${m.label} ${it.description ?? ""}`
		}));
	});
	Object.values(locations).forEach((loc) => {
		out.push({
			id: `city-${loc.slug}`,
			label: loc.name,
			href: `/${loc.slug}`,
			group: "Bairros & Cidades",
			hint: "Cidade",
			text: loc.name
		});
		loc.neighborhoods.forEach((b, i) => out.push({
			id: `bairro-${loc.slug}-${slugify(b)}-${i}`,
			label: `${b} — ${loc.name}`,
			href: `/bairros/${loc.slug}/${slugify(b)}`,
			group: "Bairros & Cidades",
			hint: "Bairro",
			text: `${b} ${loc.name}`
		}));
	});
	ALL_BRANDS.forEach((br) => out.push({
		id: `brand-${slugify(br)}`,
		label: br,
		href: `/servicos?marca=${encodeURIComponent(br)}`,
		group: "Marcas",
		hint: "Marca atendida",
		text: br
	}));
	ARTICLES.forEach((a) => out.push({
		id: `blog-${a.slug}`,
		label: a.title,
		href: `/blog/${a.slug}`,
		group: "Blog & FAQ",
		hint: a.category ? `Blog · ${a.category}` : "Blog",
		text: `${a.title} ${a.category ?? ""}`
	}));
	return out;
};
var GROUPS = [
	{
		key: "Serviços",
		icon: Wrench
	},
	{
		key: "Bairros & Cidades",
		icon: MapPin
	},
	{
		key: "Marcas",
		icon: Tag
	},
	{
		key: "Blog & FAQ",
		icon: BookOpen
	}
];
var norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
var Buscar = () => {
	const [params, setParams] = useSearchParams();
	const [q, setQ] = (0, import_react.useState)(params.get("q") ?? "");
	const [cidade, setCidade] = (0, import_react.useState)(params.get("cidade") ?? "");
	const [bairro, setBairro] = (0, import_react.useState)(params.get("bairro") ?? "");
	const [servico, setServico] = (0, import_react.useState)(params.get("servico") ?? "");
	const [active, setActive] = (0, import_react.useState)("Todos");
	const index = (0, import_react.useMemo)(buildIndex, []);
	(0, import_react.useEffect)(() => {
		const next = new URLSearchParams(params);
		if (q) next.set("q", q);
		else next.delete("q");
		if (cidade) next.set("cidade", cidade);
		else next.delete("cidade");
		if (bairro) next.set("bairro", bairro);
		else next.delete("bairro");
		if (servico) next.set("servico", servico);
		else next.delete("servico");
		setParams(next, { replace: true });
		if (q.trim().length >= 2) trackSearch({
			surface: "buscar_page",
			label: q.slice(0, 80)
		});
	}, [
		q,
		cidade,
		bairro,
		servico
	]);
	const cities = (0, import_react.useMemo)(() => Object.values(locations).map((l) => ({
		slug: l.slug,
		name: l.name
	})), []);
	const bairros = (0, import_react.useMemo)(() => {
		const loc = Object.values(locations).find((l) => l.slug === cidade);
		return loc ? Array.from(new Set(loc.neighborhoods)) : [];
	}, [cidade]);
	const servicos = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		MACRO_NAV.forEach((m) => m.items.forEach((it) => set.add(it.label)));
		return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
	}, []);
	const results = (0, import_react.useMemo)(() => {
		const terms = [
			q,
			cidade ? cities.find((c) => c.slug === cidade)?.name ?? "" : "",
			bairro,
			servico
		].map((t) => norm(String(t).trim())).filter(Boolean);
		if (!terms.length) return index;
		return index.filter((e) => terms.some((t) => norm(e.text).includes(t)));
	}, [
		q,
		cidade,
		bairro,
		servico,
		index,
		cities
	]);
	const cidadeNome = cities.find((c) => c.slug === cidade)?.name ?? "";
	const waText = [
		"Olá! Vim da busca do site Mestre dos Serviços.",
		servico ? `• Serviço: ${servico}` : null,
		cidadeNome ? `• Cidade: ${cidadeNome}` : null,
		bairro ? `• Bairro: ${bairro}` : null,
		q.trim() ? `• Busca: ${q.trim()}` : null,
		"",
		"Podem me passar orçamento e disponibilidade?"
	].filter(Boolean).join("\n");
	const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
	const onWhatsApp = () => trackWhatsApp({
		surface: "buscar_page",
		label: waText.slice(0, 100),
		service: servico || void 0,
		city: cidadeNome || void 0,
		neighborhood: bairro || void 0
	});
	const suggestions = (0, import_react.useMemo)(() => q.trim().length >= 2 ? results.slice(0, 6) : [], [q, results]);
	const filtered = active === "Todos" ? results : results.filter((e) => e.group === active);
	const counts = (0, import_react.useMemo)(() => {
		const c = { Todos: results.length };
		GROUPS.forEach((g) => c[g.key] = results.filter((e) => e.group === g.key).length);
		return c;
	}, [results]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("title", { children: [q ? `Busca: ${q}` : "Busca inteligente", " | Mestre dos Serviços"] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Busca inteligente: serviços, bairros, cidades, marcas e artigos do blog Mestre dos Serviços."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: URL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Busca inteligente | Mestre dos Serviços"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: "Busque serviços, bairros, cidades e marcas atendidas em Curitiba e região."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: URL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:type",
					content: "website"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "twitter:card",
					content: "summary_large_image"
				}),
				q ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "robots",
					content: "noindex,follow"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "WebSite",
						name: "Mestre dos Serviços",
						url: SITE,
						potentialAction: {
							"@type": "SearchAction",
							target: {
								"@type": "EntryPoint",
								urlTemplate: `${SITE}/buscar?q={search_term_string}`
							},
							"query-input": "required name=search_term_string"
						}
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-3",
									children: "Busca inteligente"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-sm md:text-base mb-5",
									children: "Encontre serviços, bairros, marcas e artigos em um só lugar."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										autoFocus: true,
										value: q,
										onChange: (e) => setQ(e.target.value),
										"aria-label": "Buscar serviços, bairros, cidades e marcas",
										placeholder: "Ex.: interfone batel, intelbras, montagem ikea, drywall sjp…",
										className: "pl-9 h-12 text-base bg-background"
									})]
								}),
								suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 flex flex-wrap gap-2 justify-center",
									"aria-label": "Sugestões rápidas",
									children: suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: s.href,
										onClick: () => trackSearch({
											surface: "buscar_suggestion",
											label: s.label
										}),
										className: "inline-flex items-center rounded-full bg-background/90 px-3 py-1 text-xs text-foreground hover:bg-background",
										children: s.label
									}) }, `sug-${s.id}`))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid gap-2 sm:grid-cols-3 text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "f-servico",
											className: "block text-xs text-primary-foreground/80 mb-1",
											children: "Serviço"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "f-servico",
											value: servico,
											onChange: (e) => setServico(e.target.value),
											className: "w-full h-10 rounded-md border border-border bg-background px-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Todos os serviços"
											}), servicos.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: s,
												children: s
											}, s))]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "f-cidade",
											className: "block text-xs text-primary-foreground/80 mb-1",
											children: "Cidade"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "f-cidade",
											value: cidade,
											onChange: (e) => {
												setCidade(e.target.value);
												setBairro("");
											},
											className: "w-full h-10 rounded-md border border-border bg-background px-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: "Todas as cidades"
											}), cities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: c.slug,
												children: c.name
											}, c.slug))]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "f-bairro",
											className: "block text-xs text-primary-foreground/80 mb-1",
											children: "Bairro"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "f-bairro",
											value: bairro,
											onChange: (e) => setBairro(e.target.value),
											disabled: !bairros.length,
											className: "w-full h-10 rounded-md border border-border bg-background px-2 text-sm disabled:opacity-60",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: bairros.length ? "Todos os bairros" : "Selecione a cidade"
											}), bairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: b,
												children: b
											}, b))]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: waUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: onWhatsApp,
									className: "mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Falar no WhatsApp com estes filtros"]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-6 bg-muted/30 sticky top-[148px] md:top-[164px] z-10 border-b border-border/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4 text-foreground/60 mr-1" }), ["Todos", ...GROUPS.map((g) => g.key)].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: active === g ? "default" : "outline",
									onClick: () => setActive(g),
									children: [
										g,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-1.5 text-xs opacity-70",
											children: [
												"(",
												counts[g] ?? 0,
												")"
											]
										})
									]
								}, g))]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center py-12",
								role: "status",
								"aria-live": "polite",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-foreground/70",
										children: [
											"Nada encontrado",
											q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" para ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: q })] }) : null,
											". Tente outra palavra ou use os atalhos abaixo."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 flex flex-wrap justify-center gap-2",
										children: [
											"/servicos",
											"/areas-atendidas",
											"/precos",
											"/contato"
										].map((href) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: href,
											onClick: () => trackSearch({
												surface: "buscar_empty_fallback",
												label: href
											}),
											className: "rounded-full border border-border px-3 py-1.5 text-sm hover:bg-muted",
											children: href
										}, href))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										onClick: onWhatsApp,
										className: "mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), "Pedir ajuda no WhatsApp"]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border/50 rounded-xl border border-border/50 bg-card overflow-hidden",
								children: filtered.slice(0, 200).map((e) => {
									const Icon = GROUPS.find((g) => g.key === e.group)?.icon ?? Wrench;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: e.href,
										onClick: () => trackSearch({
											surface: "buscar_result",
											label: e.label
										}),
										className: "flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-secondary shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex-1 truncate",
												children: e.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-foreground/55 shrink-0",
												children: e.hint
											})
										]
									}) }, e.id);
								})
							}), filtered.length > 200 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-foreground/55 mt-3",
								children: "Mostrando os 200 primeiros resultados — refine sua busca."
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var SplitComponent = Buscar;
//#endregion
export { SplitComponent as component };
