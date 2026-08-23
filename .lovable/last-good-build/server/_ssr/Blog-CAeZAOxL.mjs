import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1, o as useSearchParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as Input } from "./input-DZABqqwC.mjs";
import { a as trackBlogSearch, i as trackBlogFilter } from "./track-BM69EJCD.mjs";
import { Fn as Clock, Kn as ChevronRight, T as Tag, V as Search, qn as ChevronLeft } from "../_libs/lucide-react.mjs";
import { c as getCategories, i as categorySlug, l as getCategoryByName, n as TODAY_ISO, o as getArticleCover, r as buildCoverSrc, t as ARTICLES } from "./blogArticles-YEYIT_CP.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Blog-CAeZAOxL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PAGE_SIZE = 9;
var SITE = "https://www.mestredosservicos.com.br";
var CITY_NAMES = {
	"curitiba": "Curitiba",
	"sao-jose-dos-pinhais": "São José dos Pinhais",
	"pinhais": "Pinhais",
	"colombo": "Colombo",
	"araucaria": "Araucária",
	"campo-largo": "Campo Largo",
	"piraquara": "Piraquara"
};
var Blog = () => {
	const { categorySlug: catSlug, cidadeSlug } = useParams();
	const cityName = cidadeSlug ? CITY_NAMES[cidadeSlug] : null;
	const [params, setParams] = useSearchParams();
	const categories = getCategories();
	const activeCategory = catSlug ? getCategoryByName(catSlug) : null;
	if (catSlug && !activeCategory) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/blog",
		replace: true
	});
	if (cidadeSlug && !cityName) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: `/blog/categoria/${catSlug}`,
		replace: true
	});
	const q = (params.get("q") || "").trim();
	const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
	const filtered = (0, import_react.useMemo)(() => {
		const ql = q.toLowerCase();
		return ARTICLES.filter((a) => {
			if (activeCategory && a.category !== activeCategory) return false;
			if (!ql) return true;
			return a.title.toLowerCase().includes(ql) || a.excerpt.toLowerCase().includes(ql) || a.keywords.toLowerCase().includes(ql) || a.category.toLowerCase().includes(ql);
		});
	}, [q, activeCategory]);
	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const safePage = Math.min(page, totalPages);
	const start = (safePage - 1) * PAGE_SIZE;
	const pageArticles = filtered.slice(start, start + PAGE_SIZE);
	const isPortalView = !q && !activeCategory && safePage === 1;
	const featured = isPortalView ? filtered[0] : null;
	const secondaries = isPortalView ? filtered.slice(1, 5) : [];
	const restByCategory = (0, import_react.useMemo)(() => {
		if (!isPortalView) return [];
		const used = new Set([featured?.slug, ...secondaries.map((s) => s.slug)].filter(Boolean));
		const remaining = ARTICLES.filter((a) => !used.has(a.slug));
		const groups = {};
		for (const a of remaining) (groups[a.category] ||= []).push(a);
		return Object.entries(groups).map(([name, items]) => ({
			name,
			slug: categorySlug(name),
			items: items.slice(0, 4)
		})).sort((a, b) => b.items.length - a.items.length);
	}, [
		isPortalView,
		featured,
		secondaries
	]);
	(0, import_react.useEffect)(() => {
		if (q) trackBlogSearch(q, filtered.length);
	}, [q, filtered.length]);
	(0, import_react.useEffect)(() => {
		if (activeCategory) trackBlogFilter(activeCategory);
	}, [activeCategory]);
	const setParam = (key, value) => {
		const next = new URLSearchParams(params);
		if (!value) next.delete(key);
		else next.set(key, value);
		if (key !== "page") next.delete("page");
		setParams(next);
	};
	const goPage = (p) => {
		setParam("page", p <= 1 ? null : String(p));
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	const baseUrl = activeCategory && cidadeSlug ? `${SITE}/blog/categoria/${catSlug}/${cidadeSlug}` : activeCategory ? `${SITE}/blog/categoria/${catSlug}` : `${SITE}/blog`;
	const canonical = safePage === 1 ? baseUrl : `${baseUrl}?page=${safePage}`;
	const heading = activeCategory && cityName ? `${activeCategory} em ${cityName} — Blog` : activeCategory ? `Blog — ${activeCategory}` : "Blog Mestre dos Serviços";
	const subheading = activeCategory && cityName ? `Guias, dicas e profissionais de ${activeCategory.toLowerCase()} em ${cityName}. Atendimento Mestre dos Serviços via WhatsApp.` : activeCategory ? `Guias, dicas e tutoriais sobre ${activeCategory.toLowerCase()} em Curitiba e região.` : "Guias práticos, comparativos de preço e dicas profissionais para escolher bem o serviço técnico certo em Curitiba e região.";
	const blogSchema = {
		"@context": "https://schema.org",
		"@type": "Blog",
		name: heading,
		url: baseUrl,
		description: subheading,
		blogPost: filtered.map((a) => ({
			"@type": "BlogPosting",
			headline: a.title,
			description: a.excerpt,
			keywords: a.keywords,
			image: buildCoverSrc(getArticleCover(a), 1200, 800),
			datePublished: TODAY_ISO,
			dateModified: TODAY_ISO,
			author: {
				"@type": "Organization",
				name: "Mestre dos Serviços"
			},
			mainEntityOfPage: `${SITE}/blog/${a.slug}`,
			url: `${SITE}/blog/${a.slug}`
		}))
	};
	const breadcrumbSchema = {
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
				name: "Blog",
				item: `${SITE}/blog`
			},
			...activeCategory ? [{
				"@type": "ListItem",
				position: 3,
				name: activeCategory,
				item: baseUrl
			}] : []
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: activeCategory ? `${activeCategory} — Blog Mestre dos Serviços` : safePage === 1 ? "Blog | Guias e Dicas de Serviços Técnicos em Curitiba — Mestre dos Serviços" : `Blog — Página ${safePage} | Mestre dos Serviços` }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: subheading
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: canonical
		}),
		safePage > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "prev",
			href: safePage - 1 === 1 ? baseUrl : `${baseUrl}?page=${safePage - 1}`
		}),
		safePage < totalPages && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "next",
			href: `${baseUrl}?page=${safePage + 1}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "alternate",
			type: "application/rss+xml",
			title: "Blog Mestre dos Serviços",
			href: `${SITE}/rss.xml`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(blogSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Breadcrumb",
						className: "text-xs text-muted-foreground mb-6 flex items-center gap-1 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/",
								className: "hover:text-primary",
								children: "Início"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/blog",
								className: "hover:text-primary",
								children: "Blog"
							}),
							activeCategory && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/80",
								children: activeCategory
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "max-w-3xl mx-auto text-center mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl md:text-5xl font-bold text-primary mb-4",
							children: heading
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg text-muted-foreground",
							children: subheading
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-4xl mx-auto mb-8 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								const fd = new FormData(e.currentTarget);
								setParam("q", String(fd.get("q") || "") || null);
							},
							className: "relative",
							role: "search",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									name: "q",
									defaultValue: q,
									placeholder: "Buscar por título, categoria ou serviço...",
									className: "pl-9 pr-24",
									"aria-label": "Buscar artigos",
									maxLength: 80
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									size: "sm",
									className: "absolute right-1 top-1/2 -translate-y-1/2",
									children: "Buscar"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: "/blog",
								className: `text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${!activeCategory ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"}`,
								children: [
									"Todas (",
									ARTICLES.length,
									")"
								]
							}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: `/blog/categoria/${c.slug}`,
								className: `text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1 ${activeCategory === c.name ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }),
									" ",
									c.name,
									" (",
									c.count,
									")"
								]
							}, c.slug))]
						})]
					}),
					q && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground text-center mb-6",
						children: [
							filtered.length,
							" resultado",
							filtered.length !== 1 && "s",
							" para",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
								className: "text-foreground",
								children: [
									" \"",
									q,
									"\""
								]
							}),
							" — ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setParam("q", null),
								className: "underline hover:text-primary",
								children: "limpar"
							})
						]
					}),
					isPortalView && featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "max-w-6xl mx-auto mb-12 grid lg:grid-cols-3 gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: `/blog/${featured.slug}`,
							className: "lg:col-span-2 group relative overflow-hidden rounded-2xl border border-border/50 bg-card aspect-[16/10]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: buildCoverSrc(getArticleCover(featured), 1280, 800),
									alt: featured.title,
									width: 1280,
									height: 800,
									loading: "eager",
									fetchPriority: "high",
									decoding: "async",
									onError: (e) => {
										e.currentTarget.src = "/blog/placeholder.svg";
										e.currentTarget.onerror = null;
									},
									className: "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-x-0 bottom-0 p-6 md:p-8 text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-block bg-secondary text-secondary-foreground text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded",
											children: [featured.category, " · Destaque"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl md:text-4xl font-bold mt-3 leading-tight drop-shadow",
											children: featured.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "hidden md:block text-white/85 mt-2 text-sm md:text-base line-clamp-2 max-w-2xl",
											children: featured.excerpt
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 mt-3 text-xs md:text-sm font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
												" ",
												featured.readTime,
												" de leitura"
											]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 lg:grid-cols-1 gap-4",
							children: secondaries.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: `/blog/${a.slug}`,
								className: "group flex flex-col lg:flex-row gap-3 bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-[16/10] lg:aspect-auto lg:w-32 lg:flex-shrink-0 bg-muted overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: buildCoverSrc(getArticleCover(a), 320, 200),
										alt: a.title,
										width: 320,
										height: 200,
										loading: "lazy",
										decoding: "async",
										onError: (e) => {
											e.currentTarget.src = "/blog/placeholder.svg";
											e.currentTarget.onerror = null;
										},
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 lg:py-2 lg:pr-3 lg:pl-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold text-secondary uppercase tracking-wide",
										children: a.category
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-primary mt-1 line-clamp-3 leading-snug",
										children: a.title
									})]
								})]
							}, a.slug))
						})]
					}), restByCategory.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "max-w-6xl mx-auto mb-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex items-end justify-between mb-4 border-b border-border/60 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl md:text-2xl font-bold text-primary flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-1.5 h-6 bg-secondary rounded-sm" }), g.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: `/blog/categoria/${g.slug}`,
								className: "text-xs font-semibold text-secondary hover:underline",
								children: "Ver todas →"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
							children: g.items.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: `/blog/${a.slug}`,
								className: "group flex flex-col bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary hover:shadow-md transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-[16/10] bg-muted overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: buildCoverSrc(getArticleCover(a), 480, 300),
										alt: a.title,
										width: 480,
										height: 300,
										loading: "lazy",
										decoding: "async",
										onError: (e) => {
											e.currentTarget.src = "/blog/placeholder.svg";
											e.currentTarget.onerror = null;
										},
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 flex-1 flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-secondary uppercase tracking-wide",
											children: a.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-sm font-bold text-primary mt-1 line-clamp-3 leading-snug flex-1",
											children: a.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-muted-foreground mt-2 flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
												" ",
												a.readTime
											]
										})
									]
								})]
							}, a.slug))
						})]
					}, g.slug))] }) : pageArticles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-xl mx-auto text-center py-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground mb-4",
							children: "Nenhum artigo encontrado para esta busca."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/blog",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								children: "Ver todos os artigos"
							})
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto",
						children: pageArticles.map((a) => {
							const cover = getArticleCover(a);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								id: a.slug,
								className: "overflow-hidden hover:shadow-lg transition-shadow flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: `/blog/${a.slug}`,
									className: "block aspect-[3/2] bg-muted overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: buildCoverSrc(cover, 800, 533),
										alt: a.title,
										width: 800,
										height: 533,
										loading: "lazy",
										decoding: "async",
										onError: (e) => {
											e.currentTarget.src = "/blog/placeholder.svg";
											e.currentTarget.onerror = null;
										},
										className: "w-full h-full object-cover hover:scale-105 transition-transform duration-500"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "p-6 flex-1 flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-muted-foreground flex items-center gap-3 mb-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: `/blog/categoria/${categorySlug(a.category)}`,
												className: "inline-block bg-secondary/15 text-secondary font-semibold px-2 py-0.5 rounded hover:bg-secondary/25 transition-colors",
												children: a.category
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
													" ",
													a.readTime,
													" de leitura"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-bold mb-2 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: `/blog/${a.slug}`,
												className: "hover:underline",
												children: a.title
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground mb-4 flex-1",
											children: a.excerpt
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: `/blog/${a.slug}`,
											className: "text-secondary font-semibold text-sm hover:underline mt-auto",
											children: "Ler artigo completo →"
										})
									]
								})]
							}, a.slug);
						})
					}),
					!isPortalView && totalPages > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Paginação do blog",
						className: "max-w-6xl mx-auto mt-10 flex items-center justify-center gap-2 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => goPage(safePage - 1),
								disabled: safePage <= 1,
								className: "gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), " Anterior"]
							}),
							Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: p === safePage ? "default" : "outline",
								size: "sm",
								onClick: () => goPage(p),
								"aria-current": p === safePage ? "page" : void 0,
								className: "min-w-[2.25rem]",
								children: p
							}, p)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => goPage(safePage + 1),
								disabled: safePage >= totalPages,
								className: "gap-1",
								children: ["Próxima ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "max-w-3xl mx-auto mt-16 prose prose-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-primary mb-4",
								children: "Guias empresariais"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "text-muted-foreground mb-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/guias/organizacao-de-ti-para-pequenos-escritorios",
										className: "text-secondary font-semibold hover:underline",
										children: "Como organizar a informática de um pequeno escritório"
									}),
									" ",
									"— inventário, rede, backup, acessos e o que registrar antes de pedir suporte."
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/guias/como-escolher-uma-workstation",
										className: "text-secondary font-semibold hover:underline",
										children: "Como escolher uma workstation profissional"
									}),
									" ",
									"— levantamento de requisitos, critérios por componente e limites de avaliação."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-primary mb-4",
								children: "Por que confiar no Mestre dos Serviços?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: "Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo com profissionais verificados, garantia escrita, orçamento pré-aprovado e atendimento ágil via WhatsApp."
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/blog" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { Blog as default };
