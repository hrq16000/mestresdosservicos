import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, P as ShieldCheck, gt as Music4, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as informatica_default } from "./informatica-RVNuC3jE.mjs";
import { t as assistencia_tecnica_default } from "./assistencia-tecnica-CTN40POh.mjs";
import { t as getImageCredit } from "./imageCredits-0lMdiBxV.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as assistencia_premium_default } from "./assistencia-premium-CKMIoI3n.mjs";
import { n as AUDIO_TOPICS, t as AUDIO_LABOR_LINE } from "./audioRepair-DpbWZBEE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AudioRepairPageTemplate-YwNg75WS.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PHOTOS = {
	"assistencia-tecnica.jpg": assistencia_tecnica_default,
	"assistencia-premium.jpg": assistencia_premium_default,
	"informatica.jpg": informatica_default
};
/**
* Página de conteúdo do cluster de áudio (micro-system, rádio, caixa de som,
* amplificador e fontes de scooter). FAQ visível mantém paridade 1:1 com o
* JSON-LD de FAQPage e o Service declara a mão de obra inicial.
*/
var AudioRepairPageTemplate = ({ topic }) => {
	const url = `${SITE}/${topic.slug}`;
	const credit = getImageCredit(topic.photo);
	const outros = AUDIO_TOPICS.filter((t) => t.slug !== topic.slug);
	const schemas = [
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name: topic.name,
			serviceType: topic.name,
			url,
			description: topic.description,
			areaServed: [
				"Curitiba",
				"São José dos Pinhais",
				"Pinhais",
				"Colombo",
				"Araucária",
				"Campo Largo"
			].map((n) => ({
				"@type": "City",
				name: n
			})),
			provider: {
				"@type": "LocalBusiness",
				name: "Mestre dos Serviços",
				url: SITE
			},
			offers: {
				"@type": "Offer",
				priceCurrency: "BRL",
				price: "99.99",
				priceSpecification: {
					"@type": "PriceSpecification",
					priceCurrency: "BRL",
					minPrice: "99.99",
					description: "Mão de obra a partir de R$ 99,99 (até 30 min de bancada). Peças orçadas à parte."
				},
				availability: "https://schema.org/InStock",
				url
			}
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: topic.faqs.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		},
		{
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
					name: "Conserto de som e áudio",
					item: `${SITE}/conserto-som-audio`
				},
				{
					"@type": "ListItem",
					position: 3,
					name: topic.name,
					item: url
				}
			]
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: topic.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: topic.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: url
				}),
				schemas.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(s)
				}, i))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "Trilha de navegação",
								className: "mb-6 text-sm text-primary-foreground/70",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											className: "hover:underline",
											children: "Início"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": "true",
											children: "/"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/conserto-som-audio",
											className: "hover:underline",
											children: "Conserto de som e áudio"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": "true",
											children: "/"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-current": "page",
											className: "text-primary-foreground",
											children: topic.short
										})
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "inline-flex items-center justify-center w-16 h-16 bg-secondary/20 rounded-2xl mb-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music4, { className: "h-8 w-8 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4",
										children: [topic.name, " em Curitiba e Região"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-6",
										children: topic.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/70 text-sm mb-8",
										children: AUDIO_LABOR_LINE
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Assistência Técnica (eletrodomésticos)",
										defaultCity: "Curitiba",
										equipmentType: topic.short,
										placement: "hero",
										variant: "hero",
										size: "xl",
										label: `Falar sobre ${topic.short.toLowerCase()} no WhatsApp`,
										noticeClassName: "text-primary-foreground/70",
										priceHintClassName: "text-primary-foreground/80",
										showNotice: true
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container grid gap-10 lg:grid-cols-2 items-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: topic.intro.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground leading-relaxed",
									children: p
								}, p.slice(0, 40)))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "rounded-2xl overflow-hidden border border-border/50 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: PHOTOS[topic.photo],
									alt: topic.photoAlt,
									width: 1200,
									height: 800,
									loading: "lazy",
									decoding: "async",
									className: "w-full h-auto object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
									className: "p-3 text-xs text-muted-foreground",
									children: [
										"Foto real de atendimento — ",
										credit?.credit ?? "Acervo Mestre dos Serviços",
										" · ",
										credit?.license ?? "Uso proprietário autorizado"
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
								children: ["Sintomas que atendemos — ", topic.short]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid gap-3 md:grid-cols-2",
								children: topic.symptoms.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 bg-background rounded-xl p-4 border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: s
									})]
								}, s))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
								children: "Como funciona o reparo em bancada"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "space-y-4",
								children: topic.bench.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-4 rounded-xl border border-border/50 p-4 bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary font-bold",
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold text-foreground",
										children: b.step
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-1 leading-relaxed",
										children: b.detail
									})] })]
								}, b.step))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: "Assistência Técnica (eletrodomésticos)",
						city: "Curitiba"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl grid gap-10 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl font-bold mb-5 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-5 w-5 text-secondary" }), " Peças e componentes que substituímos"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: topic.parts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-muted-foreground text-sm flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-secondary",
										children: "•"
									}), p]
								}, p))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl font-bold mb-5 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-secondary" }), " Marcas atendidas"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: topic.brands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "bg-background border border-border/50 rounded-full px-3 py-1.5 text-sm",
									children: b
								}, b))
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold mb-6 text-center",
								children: "Outros reparos de áudio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [outros.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${t.slug}`,
									className: "rounded-xl border border-border/50 p-4 hover:border-secondary transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: t.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-muted-foreground mt-1",
										children: t.description
									})]
								}, t.slug)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: "/conserto-som-audio",
									className: "rounded-xl border border-border/50 p-4 hover:border-secondary transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "Central de conserto de som e áudio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-muted-foreground mt-1",
										children: "Veja todos os tipos de equipamento de áudio que reparamos em Curitiba e região."
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "py-14 bg-muted/30 scroll-mt-20",
						"aria-labelledby": "faq-audio",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "faq-audio",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: ["Perguntas frequentes — ", topic.short]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: topic.faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group rounded-xl border border-border/60 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer font-semibold text-foreground",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-hero",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4",
									children: [
										"Precisa de ",
										topic.name.toLowerCase(),
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 mb-8 max-w-xl mx-auto",
									children: "Envie fotos e um vídeo do defeito pelo WhatsApp: avaliamos antes e você recebe o orçamento com prazo e valor de peças."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Assistência Técnica (eletrodomésticos)",
										defaultCity: "Curitiba",
										equipmentType: topic.short,
										placement: "final",
										variant: "hero",
										size: "xl",
										noticeClassName: "text-primary-foreground/70",
										priceHintClassName: "text-primary-foreground/80"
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
	});
};
//#endregion
export { AudioRepairPageTemplate as t };
