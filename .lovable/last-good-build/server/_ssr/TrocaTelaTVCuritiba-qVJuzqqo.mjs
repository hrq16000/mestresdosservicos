import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Fn as Clock, P as ShieldCheck, _t as Monitor } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TrocaTelaTVCuritiba-qVJuzqqo.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/troca-tela-tv-curitiba`;
var CITY = "Curitiba";
var priceTable = [
	{
		item: "Diagnóstico (viabilidade e cotação de display)",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Troca de tela — TVs 32\" a 42\" (mão de obra)",
		price: "A partir de R$ 399,99",
		duration: "1h30 a 2h30"
	},
	{
		item: "Troca de tela — TVs 43\" a 55\" (mão de obra)",
		price: "A partir de R$ 499,99",
		duration: "2h a 3h"
	},
	{
		item: "Troca de tela — TVs 65\" a 85\" (mão de obra)",
		price: "A partir de R$ 699,99",
		duration: "3h a 4h"
	},
	{
		item: "Display (peça)",
		price: "Sob orçamento por modelo",
		duration: "cotação em até 24h"
	}
];
var serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Troca de tela de TV",
	name: `Troca de tela de TV em ${CITY}`,
	description: "Substituição de display (tela) de TVs LED, QLED e OLED em Curitiba. Mão de obra a partir de R$ 399,99, peça orçada por modelo. Parecer técnico antes de qualquer cobrança.",
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		url: SITE,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: CITY,
			addressRegion: "PR",
			addressCountry: "BR"
		}
	},
	areaServed: {
		"@type": "City",
		name: CITY
	},
	url: URL,
	offers: {
		"@type": "Offer",
		availability: "https://schema.org/InStock",
		priceCurrency: "BRL",
		priceSpecification: {
			"@type": "PriceSpecification",
			priceCurrency: "BRL",
			minPrice: "399.99",
			description: "Mão de obra a partir de R$ 399,99"
		}
	},
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "84",
		bestRating: "5"
	}
};
var faqs = [
	{
		q: `Quanto custa a troca de tela de TV em ${CITY}?`,
		a: `A mão de obra em ${CITY} parte de R$ 399,99 (32\"–42\") e chega a R$ 699,99 (65\"–85\"). O display (peça) é orçado à parte por modelo. Enviamos parecer técnico por WhatsApp e comparamos custo total vs. TV nova antes de você decidir.`
	},
	{
		q: "Vale a pena trocar a tela ou comprar TV nova?",
		a: "Se o custo total (peça + mão de obra) ficar acima de 60% do valor de uma TV nova equivalente, geralmente recomendamos substituição. Somos transparentes: mostramos os dois cenários antes."
	},
	{
		q: "Qual a garantia da troca de tela?",
		a: "90 dias na mão de obra e 90 dias na peça substituída."
	},
	{
		q: "Vocês fazem em domicílio?",
		a: `Sim, para TVs acima de 50\" fazemos preferencialmente no domicílio em ${CITY} e RMC. TVs menores podem ser levadas até a bancada para reduzir custo.`
	}
];
var faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: faqs.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
};
var breadcrumb = {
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
			name: "Assistência Técnica Curitiba",
			item: `${SITE}/assistencia-tecnica-curitiba`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Troca de tela de TV Curitiba",
			item: URL
		}
	]
};
var TrocaTelaTVCuritiba = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Troca de Tela de TV em Curitiba | Mão de obra a partir de R$ 399,99" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Troca de tela (display) de TV LED, QLED e OLED em Curitiba. Mão de obra a partir de R$ 399,99. Peça orçada por modelo. Parecer técnico grátis por WhatsApp. Garantia 90 dias."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: URL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(serviceSchema)
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(faqSchema)
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(breadcrumb)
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
					className: "bg-hero py-16 md:py-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl mx-auto text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-10 w-10 text-secondary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: "Troca de tela de TV em Curitiba"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl text-secondary font-semibold mb-4",
								children: "Mão de obra a partir de R$ 399,99"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-lg mb-8",
								children: "Substituição de display (tela) para TVs LED, QLED e OLED de 32\" a 85\". Envie foto do defeito e o modelo pelo WhatsApp — enviamos cotação da peça e comparativo com TV nova antes de agendar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "hero",
								variant: "hero",
								size: "xl",
								noticeClassName: "text-primary-foreground/70"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
							children: "Preços de mão de obra por polegada"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border bg-card overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-muted/50",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-4 text-sm font-semibold",
											children: "Serviço"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-4 text-sm font-semibold",
											children: "Preço"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "p-4 text-sm font-semibold",
											children: "Duração"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: priceTable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-4",
											children: r.item
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "p-4 font-semibold text-primary",
											children: r.price
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "p-4 text-muted-foreground flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), r.duration]
										})
									]
								}, r.item)) })]
							})
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
							children: "Perguntas frequentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "bg-card rounded-xl border p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer font-semibold",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-muted-foreground",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-10 w-10 text-secondary-foreground mx-auto mb-3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2",
								children: "Cotação da peça em até 24h"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-6",
								children: "Envie modelo + foto do defeito pelo WhatsApp."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "final",
								variant: "default",
								size: "xl",
								noticeClassName: "text-secondary-foreground/80"
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
//#endregion
export { TrocaTelaTVCuritiba as t };
