import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, P as ShieldCheck } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { s as startingAt } from "./servicePriceCatalog-RRX0FYIL.mjs";
import { t as PriceDisclaimer } from "./PriceDisclaimer-C_t7RZvL.mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as NetworkPeripheralsSection } from "./NetworkPeripheralsSection-DrdT_qX5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tvServicoContent-CtqH0Tb6.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
function buildSchemas(props) {
	const url = `${SITE}/${props.slug}`;
	const provider = {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		url: SITE,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: props.city,
			addressRegion: "PR",
			addressCountry: "BR"
		},
		...props.aggregate && { aggregateRating: {
			"@type": "AggregateRating",
			ratingValue: props.aggregate.rating,
			reviewCount: props.aggregate.count,
			bestRating: "5"
		} }
	};
	return {
		url,
		service: {
			"@context": "https://schema.org",
			"@type": "Service",
			serviceType: props.serviceType,
			name: props.serviceTitle,
			description: props.metaDescription,
			provider,
			areaServed: props.neighborhood ? {
				"@type": "Place",
				name: `${props.neighborhood}, ${props.city}`
			} : {
				"@type": "City",
				name: props.city
			},
			url,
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
			}
		},
		faq: {
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: props.faqs.map((f) => ({
				"@type": "Question",
				name: f.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: f.a
				}
			}))
		},
		breadcrumb: {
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
					name: props.breadcrumbParentName,
					item: `${SITE}${props.breadcrumbParentUrl}`
				},
				{
					"@type": "ListItem",
					position: 3,
					name: props.serviceTitle,
					item: url
				}
			]
		}
	};
}
function TVServicePageTemplate(props) {
	const Icon = props.icon;
	const { url, service, faq, breadcrumb } = buildSchemas(props);
	const waHref = `https://wa.me/5541997452053?text=${encodeURIComponent(props.waMessage)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: props.metaTitle }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: props.metaDescription
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(service)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faq)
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
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-10 w-10 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: props.serviceTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xl text-secondary font-semibold mb-4",
									children: props.heroHighlight
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-lg mb-6",
									children: props.heroSubtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "hero",
									variant: "hero",
									size: "xl",
									defaultCity: props.city,
									defaultNeighborhood: props.neighborhood,
									defaultService: props.serviceType,
									noticeClassName: "text-primary-foreground/70"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: waHref,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-2 text-sm text-primary-foreground/90 underline underline-offset-4 hover:text-secondary",
										children: [
											"Ou envie mensagem pronta: “",
											props.waMessage.slice(0, 60),
											"…”"
										]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: [
										"Valores iniciais e duração estimada em ",
										props.neighborhood ? `${props.neighborhood}, ` : "",
										props.city
									]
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
													children: "Valor inicial"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "p-4 text-sm font-semibold",
													children: "Duração"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: props.priceTable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-t",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4",
													children: r.item
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 font-semibold text-primary",
													children: startingAt(r.price)
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-4 text-muted-foreground",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), r.duration]
													})
												})
											]
										}, r.item)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceDisclaimer, { className: "mt-4 justify-center text-center" }),
								props.priceFootnote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-3",
									children: props.priceFootnote
								})
							]
						})
					}),
					props.gallery && props.gallery.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "O que está incluso no atendimento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-3 gap-4",
								children: props.gallery.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
									className: "bg-card rounded-xl overflow-hidden border shadow-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: img.src,
										alt: img.alt,
										loading: "lazy",
										decoding: "async",
										width: 640,
										height: 480,
										className: "w-full h-40 md:h-48 object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
										className: "p-3 text-sm text-muted-foreground text-center",
										children: img.caption
									})]
								}, img.src))
							})]
						})
					}),
					props.brands && props.brands.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "Marcas atendidas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-4 gap-3",
								children: props.brands.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-card rounded-xl p-4 text-center border shadow-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: b
									})
								}, b))
							})]
						})
					}),
					props.showNetworkPeripherals && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkPeripheralsSection, { city: props.city }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: props.faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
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
					props.relatedLinks && props.relatedLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl md:text-2xl font-bold text-center mb-6",
								children: "Também atendemos por perto"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap justify-center gap-2",
								children: props.relatedLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: l.to,
									className: "inline-block px-4 py-2 rounded-full border bg-card hover:bg-secondary/10 text-sm",
									children: l.label
								}) }, l.to))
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
									children: props.finalCtaTitle ?? `Atendimento no mesmo dia em ${props.city}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: props.finalCtaSubtitle ?? "Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									variant: "default",
									size: "xl",
									defaultCity: props.city,
									defaultNeighborhood: props.neighborhood,
									defaultService: props.serviceType,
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
}
var CIDADES_TV = [
	{
		slug: "curitiba",
		name: "Curitiba",
		state: "PR",
		regionDescription: "Curitiba e Região Metropolitana",
		topNeighborhoods: [
			"Batel",
			"Água Verde",
			"Centro",
			"Cabral",
			"Bigorrilho",
			"Portão",
			"Boqueirão",
			"Cristo Rei",
			"Champagnat",
			"Ecoville",
			"Santa Felicidade",
			"Cajuru"
		]
	},
	{
		slug: "sao-jose-dos-pinhais",
		name: "São José dos Pinhais",
		state: "PR",
		regionDescription: "São José dos Pinhais e entorno do Aeroporto Afonso Pena",
		topNeighborhoods: [
			"Centro",
			"Afonso Pena",
			"Cidade Jardim",
			"Braga",
			"São Pedro"
		]
	},
	{
		slug: "pinhais",
		name: "Pinhais",
		state: "PR",
		regionDescription: "Pinhais e divisa leste de Curitiba",
		topNeighborhoods: [
			"Centro",
			"Weissópolis",
			"Alto Tarumã",
			"Alphaville",
			"Vargem Grande"
		]
	},
	{
		slug: "colombo",
		name: "Colombo",
		state: "PR",
		regionDescription: "Colombo e Região Metropolitana Norte",
		topNeighborhoods: [
			"Centro",
			"Maracanã",
			"Guaraituba",
			"Osasco",
			"São Gabriel"
		]
	}
];
function findCidade(slug) {
	if (!slug) return void 0;
	return CIDADES_TV.find((c) => c.slug === slug.toLowerCase());
}
/** Bairros de Curitiba habilitados para páginas dedicadas de Conserto de TV Smart. */
var TV_SMART_BAIRROS_CURITIBA = [
	"batel",
	"agua-verde",
	"centro",
	"cabral",
	"bigorrilho",
	"portao",
	"boqueirao",
	"cristo-rei",
	"champagnat",
	"ecoville",
	"santa-felicidade",
	"cajuru",
	"hauer",
	"novo-mundo",
	"juvevê"
];
function bairroLabel(slug) {
	return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
/** Cidades RMC → bairros TV Smart. */
var TV_SMART_BAIRROS_POR_CIDADE = {
	curitiba: TV_SMART_BAIRROS_CURITIBA,
	"sao-jose-dos-pinhais": [
		"centro",
		"afonso-pena",
		"cidade-jardim",
		"braga",
		"sao-pedro"
	],
	pinhais: [
		"centro",
		"weissopolis",
		"alto-taruma",
		"alphaville",
		"vargem-grande"
	],
	colombo: [
		"centro",
		"maracana",
		"guaraituba",
		"osasco",
		"sao-gabriel"
	]
};
var tv_smart_bancada_default = "/assets/tv-smart-bancada-ZX-XNzFA.jpg";
var tv_troca_tela_default = "/assets/tv-troca-tela-DatspfuL.jpg";
var wifi_mesh_instalacao_default = "/assets/wifi-mesh-instalacao-CJWLr8Xu.jpg";
var tv_smart_ferramentas_default = "/assets/tv-smart-ferramentas-H02wO9eu.jpg";
/**
* Conteúdo (pricing, FAQ, galeria) das rotas dinâmicas de TV Smart / Troca de
* Tela / Wi-Fi por cidade e bairro. Curitiba mantém páginas dedicadas com
* conteúdo próprio; RMC usa este dataset centralizado.
*/
var TV_SMART_GALLERY = [
	{
		src: tv_smart_bancada_default,
		alt: "Técnico realizando reparo em placa T-CON de TV Smart em bancada",
		caption: "Diagnóstico com multímetro e osciloscópio"
	},
	{
		src: tv_smart_ferramentas_default,
		alt: "Kit profissional para conserto de TV Smart: multímetro, placa T-CON e fitas de LED",
		caption: "Peças e ferramentas certificadas"
	},
	{
		src: tv_troca_tela_default,
		alt: "Técnico manipulando display quebrado de TV com luvas de proteção",
		caption: "Substituição de display / backlight"
	}
];
var TROCA_TELA_GALLERY = [
	{
		src: tv_troca_tela_default,
		alt: "Remoção do display LCD trincado de TV Smart de 55 polegadas",
		caption: "Retirada do display trincado"
	},
	{
		src: tv_smart_bancada_default,
		alt: "Verificação do cabo LVDS antes da instalação do novo display",
		caption: "Checagem de cabo LVDS e T-CON"
	},
	{
		src: tv_smart_ferramentas_default,
		alt: "Fitas de backlight LED e placas para reposição em TV Smart",
		caption: "Peças de reposição originais/paralelas"
	}
];
var WIFI_GALLERY = [
	{
		src: wifi_mesh_instalacao_default,
		alt: "Roteador Wi-Fi mesh sendo instalado em sala de residência",
		caption: "Instalação de mesh residencial"
	},
	{
		src: tv_smart_bancada_default,
		alt: "Configuração de rede em Smart TV via cabo e Wi-Fi",
		caption: "Configuração de Smart TV no Wi-Fi"
	},
	{
		src: tv_smart_ferramentas_default,
		alt: "Ferramentas de crimpagem e certificação de cabo estruturado",
		caption: "Cabeamento estruturado e crimpagem"
	}
];
var TV_SMART_PRICES = [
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
		item: "Placa principal / componentes específicos",
		price: "Sob orçamento",
		duration: "2h a 5h"
	}
];
var TROCA_TELA_PRICES = [
	{
		item: "Diagnóstico (viabilidade e cotação do display)",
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
var WIFI_PRICES = [
	{
		item: "Diagnóstico e otimização de rede Wi-Fi existente",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Instalação e configuração de roteador",
		price: "R$ 149,99",
		duration: "45 min a 1h"
	},
	{
		item: "Instalação de repetidor / extensor de sinal",
		price: "R$ 149,99",
		duration: "45 min a 1h"
	},
	{
		item: "Sistema mesh (2 a 3 nós)",
		price: "A partir de R$ 299,99",
		duration: "1h30 a 2h30"
	},
	{
		item: "Cabeamento estruturado por ponto",
		price: "A partir de R$ 199,99/ponto",
		duration: "sob projeto"
	},
	{
		item: "Configuração de Smart TV / streaming em Wi-Fi",
		price: "R$ 99,99",
		duration: "até 30 min"
	}
];
var TV_BRANDS = [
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
];
function tvSmartFaqsFor(place, cityLabel) {
	const region = cityLabel ? `${place} (${cityLabel})` : place;
	return [
		{
			q: `Como funciona o conserto de TV Smart em ${region}?`,
			a: `Envie fotos/vídeo do defeito e o modelo pelo WhatsApp. Confirmamos o valor (a partir de R$ 299,99) e agendamos visita em domicílio no mesmo dia em ${region} para TVs acima de 42". Diagnóstico documentado e garantia de 90 dias na mão de obra.`
		},
		{
			q: `Vocês trocam tela de TV Smart em ${region}?`,
			a: `Sim. A mão de obra parte de R$ 399,99 e o display é orçado à parte por modelo. Enviamos comparativo custo x TV nova antes de agendar.`
		},
		{
			q: `TV sem imagem, tem som — conserta em ${region}?`,
			a: `Sim. Costuma ser backlight, fonte ou T-CON. Mão de obra a partir de R$ 249,99. Se não tiver conserto viável, você paga só R$ 99,99 do diagnóstico.`
		},
		{
			q: `Quais marcas atendem em ${region}?`,
			a: `Samsung, LG, Sony, TCL, Philco, AOC, Panasonic, Philips, Semp Toshiba, Britânia, HQ e Multilaser — LED, QLED, OLED e Mini-LED até 85 polegadas.`
		},
		{
			q: "Qual a garantia?",
			a: "90 dias na mão de obra e 90 dias na peça substituída."
		}
	];
}
function trocaTelaFaqsFor(place) {
	return [
		{
			q: `Quanto custa trocar a tela de TV em ${place}?`,
			a: `Mão de obra em ${place} parte de R$ 399,99 (32"–42") e chega a R$ 699,99 (65"–85"). O display é orçado à parte por modelo. Enviamos parecer técnico e comparativo com TV nova antes de você decidir.`
		},
		{
			q: "Vale mais a pena trocar a tela ou comprar TV nova?",
			a: "Se o custo total (peça + mão de obra) ficar acima de 60% do valor de uma TV nova equivalente, geralmente recomendamos substituição. Mostramos os dois cenários com transparência."
		},
		{
			q: "Qual a garantia da troca de tela?",
			a: "90 dias na mão de obra e 90 dias na peça substituída."
		},
		{
			q: `Fazem em domicílio em ${place}?`,
			a: `Sim. Para TVs acima de 50" fazemos preferencialmente no domicílio em ${place}. TVs menores podem ser levadas até a bancada para reduzir custo.`
		}
	];
}
function wifiFaqsFor(place) {
	return [
		{
			q: `Quanto custa configurar Wi-Fi em ${place}?`,
			a: `Diagnóstico e otimização de rede existente parte de R$ 99,99 (até 30 min). Instalação de roteador R$ 149,99. Sistema mesh a partir de R$ 299,99. Cabeamento estruturado a partir de R$ 199,99/ponto.`
		},
		{
			q: "Internet lenta — vocês resolvem sem trocar plano?",
			a: "Sim. Em 70% dos casos o problema é posicionamento do roteador, canais congestionados, firmware desatualizado ou falta de mesh. Medimos velocidade em cada cômodo antes de sugerir equipamento novo."
		},
		{
			q: `Instalam mesh de qual marca em ${place}?`,
			a: "TP-Link Deco, Mercusys Halo, Xiaomi, Intelbras Twibi, Asus ZenWiFi e outras. Se você já comprou o kit, configuramos. Se ainda vai comprar, indicamos o mais adequado."
		},
		{
			q: `Fazem cabeamento estruturado em ${place}?`,
			a: `Sim. Passagem de cabo, crimpagem, patch panel e organização de rack para residências e escritórios em ${place}. Ideal para home office, streaming 4K e câmeras IP.`
		},
		{
			q: `Configuram impressora em rede em ${place}?`,
			a: `Sim, quando a impressora já está funcional: instalamos o driver oficial, colocamos o equipamento na rede Wi-Fi ou cabeada, definimos IP fixo, liberamos o compartilhamento entre os computadores e destravamos a fila de impressão. Também reconfiguramos após troca de roteador.`
		},
		{
			q: "Vocês consertam a impressora nesta visita de rede?",
			a: "Não. Nesta página o atendimento de impressoras e periféricos se limita à configuração, comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos (roletes, fusor, cabeçote, placa) dependem de assistência específica para o equipamento."
		}
	];
}
function waMessageFor(service, city, neighborhood) {
	return `Olá! Preciso de ${service} em ${neighborhood ? `${neighborhood}, ${city}` : city}. Vou enviar foto/vídeo do defeito para diagnóstico.`;
}
//#endregion
export { TV_SMART_BAIRROS_POR_CIDADE as a, WIFI_GALLERY as c, findCidade as d, trocaTelaFaqsFor as f, wifiFaqsFor as h, TV_BRANDS as i, WIFI_PRICES as l, waMessageFor as m, TROCA_TELA_PRICES as n, TV_SMART_GALLERY as o, tvSmartFaqsFor as p, TVServicePageTemplate as r, TV_SMART_PRICES as s, TROCA_TELA_GALLERY as t, bairroLabel as u };
