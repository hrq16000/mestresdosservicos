import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Kn as ChevronRight, yr as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as getArticle, o as getArticleCover, r as buildCoverSrc, s as getArticleDates, t as ARTICLES } from "./blogArticles-YEYIT_CP.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DTbIrDBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BlogPost-CkSRsq23.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var CATEGORY_LINKS = {
	"Elétrica": [{
		to: "/eletrica",
		label: "Serviços de Elétrica"
	}, {
		to: "/locais",
		label: "Bairros atendidos"
	}],
	"Hidráulica": [{
		to: "/hidraulica",
		label: "Serviços de Hidráulica"
	}, {
		to: "/locais",
		label: "Bairros atendidos"
	}],
	"Marido de Aluguel": [{
		to: "/marido-de-aluguel",
		label: "Marido de Aluguel"
	}, {
		to: "/servicos",
		label: "Todos os serviços"
	}],
	"Montagem": [{
		to: "/montagem-moveis",
		label: "Montagem de Móveis"
	}, {
		to: "/marido-de-aluguel",
		label: "Marido de Aluguel"
	}],
	"Assistência Técnica": [{
		to: "/eletronicos",
		label: "Conserto de Eletrônicos"
	}, {
		to: "/assistencia-tecnica",
		label: "Assistência Técnica"
	}],
	"Premium": [{
		to: "/assistencia-premium",
		label: "Assistência Premium (Apple/GPU)"
	}],
	"CFTV": [{
		to: "/cftv",
		label: "Instalação de CFTV"
	}],
	"Pintura": [{
		to: "/pintura",
		label: "Serviços de Pintura"
	}],
	"Facilities": [
		{
			to: "/facilities",
			label: "Facilities B2B"
		},
		{
			to: "/facilities/manutencao-predial-curitiba",
			label: "Manutenção predial em Curitiba"
		},
		{
			to: "/facilities/zeladoria-predial-curitiba",
			label: "Zeladoria predial"
		},
		{
			to: "/facilities/condominios",
			label: "Facilities para condomínios"
		},
		{
			to: "/garantias",
			label: "Garantias 1–30 anos"
		}
	],
	"Informática": [{
		to: "/informatica",
		label: "TI & Informática"
	}, {
		to: "/assistencia-tecnica",
		label: "Assistência Técnica"
	}],
	"Internet e Redes": [{
		to: "/informatica",
		label: "TI & Redes"
	}, {
		to: "/contato",
		label: "Falar com consultor"
	}],
	"Eletrônicos": [{
		to: "/eletronicos",
		label: "Conserto de Eletrônicos"
	}, {
		to: "/conserto-tv-tcl-roku",
		label: "Conserto de TV TCL/Roku"
	}]
};
var BlogPost = () => {
	const { slug } = useParams();
	const article = slug ? getArticle(slug) : void 0;
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/blog",
		replace: true
	});
	const url = `${SITE}/blog/${article.slug}`;
	const { published, modified } = getArticleDates(article);
	const coverRaw = getArticleCover(article);
	const cover1200 = buildCoverSrc(coverRaw, 1200, 800);
	const cover800 = buildCoverSrc(coverRaw, 800);
	const absCover = cover1200.startsWith("http") ? cover1200 : `${SITE}${cover1200.startsWith("/") ? "" : "/"}${cover1200}`;
	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "NewsArticle",
		headline: article.title,
		description: article.excerpt,
		keywords: article.keywords,
		inLanguage: "pt-BR",
		datePublished: published,
		dateModified: modified,
		author: [{
			"@type": "Organization",
			name: "Mestre dos Serviços",
			url: SITE
		}],
		publisher: {
			"@type": "Organization",
			name: "Mestre dos Serviços",
			logo: {
				"@type": "ImageObject",
				url: `${SITE}/logo.jpg`,
				width: 600,
				height: 60
			}
		},
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": url
		},
		articleSection: article.category,
		image: [{
			"@type": "ImageObject",
			url: absCover,
			width: 1200,
			height: 800,
			caption: article.title,
			representativeOfPage: true
		}],
		thumbnailUrl: absCover,
		isAccessibleForFree: true
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: article.faq.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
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
			{
				"@type": "ListItem",
				position: 3,
				name: article.title,
				item: url
			}
		]
	};
	const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
	const internalLinks = CATEGORY_LINKS[article.category] || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("title", { children: [article.title, " | Blog Mestre dos Serviços"] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: article.excerpt
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: article.keywords
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "article"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: article.title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: article.excerpt
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image",
			content: absCover
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image:width",
			content: "1200"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image:height",
			content: "800"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:image",
			content: absCover
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "index, follow, max-image-preview:large, max-snippet:-1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "article:published_time",
			content: published
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "article:modified_time",
			content: modified
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "article:section",
			content: article.category
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(articleSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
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
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground/80 line-clamp-1",
							children: article.title
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "max-w-3xl mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
							className: "mb-8 overflow-hidden rounded-2xl border border-border/50 bg-muted aspect-[3/2]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: cover1200,
								srcSet: `${cover800} 800w, ${cover1200} 1200w`,
								sizes: "(max-width: 768px) 100vw, 768px",
								alt: article.title,
								width: 1200,
								height: 800,
								loading: "eager",
								fetchpriority: "high",
								decoding: "async",
								onError: (e) => {
									e.currentTarget.src = "/blog/placeholder.svg";
									e.currentTarget.onerror = null;
								},
								className: "w-full h-full object-cover"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "mb-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block bg-secondary/20 text-secondary text-xs font-semibold px-3 py-1 rounded-full mb-3",
									children: article.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4",
									children: article.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg text-muted-foreground mb-4",
									children: article.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-muted-foreground flex items-center gap-4 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
											" ",
											article.readTime,
											" de leitura"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Por Mestre dos Serviços" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "prose prose-sm md:prose-base max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-primary prose-strong:text-foreground",
							dangerouslySetInnerHTML: { __html: article.contentHtml }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "my-10 p-6 bg-primary text-primary-foreground text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Precisa de ajuda profissional em Curitiba e região?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-sm mb-4",
									children: "Atendimento ágil via WhatsApp — informe seu serviço, problema e horário preferido. Orçamento pré-aprovado e garantia escrita."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: `${article.category} — ${article.title}`,
										label: "Falar com especialista no WhatsApp",
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						}),
						article.faq.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mt-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold text-primary mb-4",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
								type: "single",
								collapsible: true,
								children: article.faq.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
									value: `f-${i}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
										className: "text-left",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: f.a })]
								}, i))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mt-14",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold text-primary mb-4",
									children: "Continue lendo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid md:grid-cols-3 gap-4",
									children: related.map((a) => {
										const c = getArticleCover(a);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: `/blog/${a.slug}`,
											className: "block border border-border rounded-lg overflow-hidden hover:border-primary transition-colors group",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "aspect-[3/2] bg-muted overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: buildCoverSrc(c, 600, 400),
													alt: a.title,
													width: 600,
													height: 400,
													loading: "lazy",
													decoding: "async",
													onError: (e) => {
														e.currentTarget.src = "/blog/placeholder.svg";
														e.currentTarget.onerror = null;
													},
													className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-semibold text-secondary uppercase",
													children: a.category
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-display text-base font-bold text-primary mt-1 line-clamp-3",
													children: a.title
												})]
											})]
										}, a.slug);
									})
								}),
								internalLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 p-5 rounded-xl border border-border bg-muted/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-bold text-primary mb-3",
										children: "Veja também serviços relacionados"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: internalLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: l.to,
											className: "inline-flex items-center gap-1 text-sm bg-background border border-border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors",
											children: [
												l.label,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" })
											]
										}, l.to))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: "/blog",
										className: "inline-flex items-center gap-1 text-sm text-primary hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Voltar para o Blog"]
									})
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { BlogPost as default };
