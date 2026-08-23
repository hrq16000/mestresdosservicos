import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Fn as Clock, P as ShieldCheck, v as Tv } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as tvSmartFaqs } from "./tvSmartFaqs-YFxtlibo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConsertoTVSmartCuritiba-BI2pojZJ.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/conserto-tv-smart-curitiba`;
var CITY = "Curitiba";
var priceTable = [
	{
		item: "Diagnóstico em domicílio (TV Smart)",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Conserto de TV Smart (mão de obra)",
		price: "A partir de R$ 299,99",
		duration: "1h a 3h"
	},
	{
		item: "TV Smart sem imagem (backlight/fonte/T-CON)",
		price: "A partir de R$ 249,99",
		duration: "1h a 2h"
	},
	{
		item: "Reset de firmware / apps travando",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Placa principal / substituição de componentes",
		price: "Sob orçamento",
		duration: "2h a 5h"
	}
];
var serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Conserto de TV Smart",
	name: `Conserto de TV Smart em ${CITY}`,
	description: "Assistência técnica de TV Smart LED, QLED, OLED e Mini-LED em domicílio em Curitiba. Samsung, LG, Sony, TCL, Philco, AOC e Panasonic. Garantia 90 dias.",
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
			minPrice: "99.99",
			description: "A partir de R$ 99,99 (diagnóstico em domicílio)"
		}
	},
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "128",
		bestRating: "5"
	}
};
var faqs = tvSmartFaqs(CITY);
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
			name: "Conserto de TV Smart Curitiba",
			item: URL
		}
	]
};
var ConsertoTVSmartCuritiba = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV Smart em Curitiba | Domicílio | A partir de R$ 99,99" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Conserto de TV Smart em Curitiba em domicílio. Samsung, LG, Sony, TCL. Diagnóstico R$ 99,99 (até 30 min). Mão de obra a partir de R$ 299,99. Garantia 90 dias. WhatsApp."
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
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-10 w-10 text-secondary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: "Conserto de TV Smart em Curitiba"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl text-secondary font-semibold mb-4",
								children: "Diagnóstico em domicílio a partir de R$ 99,99"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-lg mb-8",
								children: "Assistência técnica multimarca em Curitiba para TV Smart LED, QLED, OLED e Mini-LED até 85\". Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita."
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "Preços e duração estimada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "Peças (display, fonte, T-CON, placa principal) orçadas à parte conforme modelo. Sem conserto viável, você paga apenas os R$ 99,99 do diagnóstico."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
							children: "Marcas atendidas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 md:grid-cols-4 gap-3",
							children: [
								"Samsung",
								"LG",
								"Sony",
								"TCL",
								"Philco",
								"AOC",
								"Panasonic",
								"Philips",
								"Semp Toshiba",
								"Britânia",
								"Multilaser",
								"HQ"
							].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl p-4 text-center border shadow-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: b
								})
							}, b))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-background",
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
								children: "Garantia de 90 dias na mão de obra"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-6",
								children: "Envie foto do defeito pelo WhatsApp e agende no mesmo dia."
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
export { ConsertoTVSmartCuritiba as t };
