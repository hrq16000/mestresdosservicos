import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Hn as CircleCheck } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs, t as buildLocalFaqSchema } from "./localFaqs-BJ4iUVnT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/equipment-BM7p-XOH.js
var import_jsx_runtime = require_jsx_runtime();
var EquipmentPageTemplate = ({ equipment, city, icon: Icon, description, problems, brands, neighborhoods, equipmentType, extraContent }) => {
	const faqCity = city || "Curitiba e Região";
	const faqs = getLocalFaqs({
		city: faqCity,
		service: equipment
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(buildLocalFaqSchema(faqs))
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "inline-flex items-center justify-center w-20 h-20 bg-secondary/20 rounded-2xl mb-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-10 w-10 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4",
										children: [equipment, city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-secondary",
											children: [" ", city]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8",
										children: description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: equipment,
											defaultCity: city,
											equipmentType: equipmentType ?? equipment,
											placement: "hero",
											variant: "hero",
											size: "xl",
											noticeClassName: "text-primary-foreground/70"
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
									children: "Problemas que Resolvemos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: problems.map((problem, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: problem
										})]
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
									children: "Marcas Atendidas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-3",
									children: brands.map((brand, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-background border border-border/50 rounded-full px-4 py-2 text-foreground text-sm font-medium",
										children: brand
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: equipment,
						city
					}),
					extraContent,
					neighborhoods && neighborhoods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center",
									children: ["Bairros Atendidos", city ? ` em ${city}` : ""]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-2",
									children: neighborhoods.slice(0, 20).map((neighborhood, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-muted/50 border border-border/50 rounded-lg px-3 py-1.5 text-muted-foreground text-sm",
										children: neighborhood
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-hero",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4",
									children: [
										"Precisa de ",
										equipment,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 mb-8 max-w-xl mx-auto",
									children: "Entre em contato agora e receba um orçamento sem compromisso."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: equipment,
										defaultCity: city,
										equipmentType: equipmentType ?? equipment,
										placement: "final",
										variant: "hero",
										size: "xl",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city: city || "Curitiba e Região",
						count: 6
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "py-16 bg-background scroll-mt-20",
						"aria-labelledby": "faq-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "faq-heading",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: [
									"Perguntas frequentes — ",
									equipment,
									" em ",
									faqCity
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group rounded-xl border border-border/60 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "cursor-pointer font-semibold text-foreground flex justify-between items-center",
										children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary transition-transform group-open:rotate-180",
											children: "⌄"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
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
var equipmentData = {
	geladeira: {
		name: "Conserto de Geladeira",
		slug: "conserto-geladeira",
		problems: [
			"Geladeira não liga",
			"Geladeira não gela",
			"Geladeira fazendo barulho",
			"Geladeira vazando água",
			"Motor não para de funcionar",
			"Geladeira congelando demais",
			"Luz interna não acende",
			"Borracha da porta ressecada",
			"Geladeira com gelo no freezer",
			"Compressor queimado",
			"Vazamento de gás",
			"Termostato com defeito"
		],
		brands: [
			"Brastemp",
			"Consul",
			"Electrolux",
			"Samsung",
			"LG",
			"Panasonic",
			"Continental",
			"Bosch",
			"Midea",
			"Philco",
			"Dako",
			"GE"
		]
	},
	"maquina-de-lavar": {
		name: "Conserto de Máquina de Lavar",
		slug: "conserto-maquina-de-lavar",
		problems: [
			"Máquina não liga",
			"Máquina não centrifuga",
			"Máquina não enche de água",
			"Máquina vazando água",
			"Máquina fazendo barulho",
			"Máquina não drena a água",
			"Tampa ou porta com defeito",
			"Placa eletrônica queimada",
			"Motor com problema",
			"Correia arrebentada",
			"Timer com defeito",
			"Máquina trepidando muito"
		],
		brands: [
			"Brastemp",
			"Consul",
			"Electrolux",
			"Samsung",
			"LG",
			"Panasonic",
			"Mueller",
			"Colormaq",
			"Midea",
			"Wanke",
			"Suggar",
			"Latina"
		]
	},
	"micro-ondas": {
		name: "Conserto de Micro-ondas",
		slug: "conserto-micro-ondas",
		problems: [
			"Micro-ondas não liga",
			"Micro-ondas não aquece",
			"Prato giratório não funciona",
			"Painel não responde",
			"Micro-ondas fazendo faísca",
			"Porta não fecha direito",
			"Micro-ondas desligando sozinho",
			"Barulho estranho ao ligar",
			"Magnetron queimado",
			"Fusível queimado",
			"Transformador com defeito",
			"Capacitor com problema"
		],
		brands: [
			"Electrolux",
			"Brastemp",
			"Consul",
			"LG",
			"Samsung",
			"Panasonic",
			"Philco",
			"Midea",
			"Britânia",
			"Fischer",
			"Mondial",
			"Cadence"
		]
	},
	tv: {
		name: "Conserto de TV",
		slug: "conserto-tv",
		problems: [
			"TV não liga",
			"Tela preta com som",
			"TV sem imagem e sem som",
			"Linhas na tela",
			"TV desligando sozinha",
			"TV sem cores",
			"Tela quebrada",
			"TV não conecta Wi-Fi",
			"Controle remoto não funciona",
			"Fonte queimada",
			"Placa principal com defeito",
			"Backlight queimado"
		],
		brands: [
			"Samsung",
			"LG",
			"Sony",
			"Philips",
			"Panasonic",
			"TCL",
			"AOC",
			"Philco",
			"Semp",
			"Hisense",
			"Toshiba",
			"Sharp"
		]
	},
	"ar-condicionado": {
		name: "Conserto de Ar-Condicionado",
		slug: "conserto-ar-condicionado",
		problems: [
			"Ar não liga",
			"Ar não gela",
			"Ar pingando água",
			"Ar fazendo barulho",
			"Ar com mau cheiro",
			"Controle não funciona",
			"Compressor não liga",
			"Ar desligando sozinho",
			"Vazamento de gás",
			"Motor do ventilador queimado",
			"Placa eletrônica com defeito",
			"Ar congelando"
		],
		brands: [
			"LG",
			"Samsung",
			"Electrolux",
			"Consul",
			"Springer",
			"Midea",
			"Carrier",
			"Fujitsu",
			"Daikin",
			"Gree",
			"Philco",
			"Elgin"
		]
	},
	fogao: {
		name: "Conserto de Fogão",
		slug: "conserto-fogao",
		problems: [
			"Fogão não acende",
			"Chama fraca ou irregular",
			"Acendimento automático não funciona",
			"Vazamento de gás",
			"Forno não liga",
			"Forno não aquece direito",
			"Queimadores entupidos",
			"Válvula com defeito",
			"Trempe quebrada",
			"Vidro do forno quebrado",
			"Timer do forno com defeito",
			"Grelha com problema"
		],
		brands: [
			"Brastemp",
			"Consul",
			"Electrolux",
			"Atlas",
			"Dako",
			"Fischer",
			"Mueller",
			"Itatiaia",
			"Suggar",
			"Esmaltec",
			"Continental",
			"Venax"
		]
	},
	ferramentas: {
		name: "Conserto de Ferramentas Elétricas",
		slug: "conserto-ferramentas",
		problems: [
			"Ferramenta não liga",
			"Ferramenta sem força",
			"Motor queimado",
			"Escova de carvão gasta",
			"Mandril com folga",
			"Gatilho com defeito",
			"Cabo de energia partido",
			"Engrenagem quebrada",
			"Ferramenta esquentando demais",
			"Rolamento com defeito",
			"Interruptor queimado",
			"Ferramenta fazendo faísca"
		],
		brands: [
			"Bosch",
			"Makita",
			"DeWalt",
			"Black+Decker",
			"Skil",
			"Stanley",
			"Milwaukee",
			"Vonder",
			"Ferrari",
			"Schulz",
			"Einhell",
			"Sparta"
		]
	}
};
//#endregion
export { equipmentData as n, EquipmentPageTemplate as t };
