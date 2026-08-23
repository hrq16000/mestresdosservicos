import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Vt as Laptop, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/manutencao-notebook-CH5opDX4.js
var import_jsx_runtime = require_jsx_runtime();
var TOC = [
	{
		id: "servicos",
		label: "Problemas atendidos"
	},
	{
		id: "diagnostico",
		label: "Diagnóstico"
	},
	{
		id: "reparos-fisicos",
		label: "Reparos físicos"
	},
	{
		id: "marcas",
		label: "Marcas atendidas"
	},
	{
		id: "sintomas",
		label: "Quando pedir suporte"
	}
];
var REPAIRS = [
	"Tela",
	"Teclado",
	"Bateria",
	"Conector de carga",
	"Carcaça",
	"Dobradiça",
	"Refrigeração",
	"SSD",
	"Memória",
	"Placa-mãe mediante avaliação",
	"Contato com líquido mediante avaliação"
];
var SYMPTOMS = [
	"Notebook lento ou travando",
	"Aquecimento e desligamento repentino",
	"Não liga ou não carrega",
	"Tela com manchas, linhas ou trincada",
	"Teclas sem resposta",
	"Bateria com autonomia muito curta"
];
var ManutencaoNotebook = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Manutenção de Notebook Curitiba | Conserto e Upgrade | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade SSD e RAM. Dell, HP, Lenovo, Asus. Atendimento em domicílio. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/manutencao-notebook"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Service",
				"name": "Manutenção de Notebook",
				"description": "Serviço de manutenção e conserto de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e RAM.",
				"url": "https://www.mestredosservicos.com.br/manutencao-notebook",
				"provider": {
					"@type": "LocalBusiness",
					"name": "Mestre dos Serviços",
					"telephone": "+5541997452053"
				},
				"areaServed": [
					{
						"@type": "City",
						"name": "Curitiba"
					},
					{
						"@type": "City",
						"name": "São José dos Pinhais"
					},
					{
						"@type": "City",
						"name": "Pinhais"
					},
					{
						"@type": "City",
						"name": "Colombo"
					}
				],
				"offers": {
					"@type": "Offer",
					"price": "99.99",
					"priceCurrency": "BRL"
				}
			})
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "h-10 w-10 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: "Manutenção de Notebook e Computador"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl text-secondary font-semibold mb-4",
										children: "Notebooks e desktops · todas as marcas e modelos"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: "Conserto e manutenção de notebook em Curitiba. Troca de tela, teclado, bateria, upgrade de SSD e memória RAM. Atendimento em domicílio."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "hero",
											variant: "hero",
											size: "xl",
											noticeClassName: "text-primary-foreground/70"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {
										tone: "onDark",
										className: "mt-8 text-left"
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-6 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "servicos",
						className: "scroll-mt-24 py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
										children: "Nossos Serviços"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: [
											"Formatação e instalação de Windows",
											"Troca de tela de notebook",
											"Troca de teclado",
											"Substituição de bateria",
											"Upgrade de memória RAM",
											"Troca de HD por SSD",
											"Limpeza interna e troca de pasta térmica",
											"Reparo de placa-mãe",
											"Troca de dobradiças",
											"Conserto de entrada de carregador"
										].map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-foreground",
												children: service
											})]
										}, index))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "diagnostico",
										className: "scroll-mt-24 grid gap-4 md:grid-cols-2 mt-10",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
												variant: "verificamos",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
													className: "list-disc pl-5 space-y-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Alimentação, carga e estado da bateria." }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Temperatura e sistema de refrigeração." }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Saúde do disco e memória instalada." }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tela, teclado, conectores e dobradiças." })
													]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
												variant: "limites",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Reparos em placa-mãe e casos de contato com líquido dependem de avaliação em bancada e da disponibilidade da peça específica do modelo." })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
												variant: "autorizar",
												className: "md:col-span-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "O valor é informado antes da execução. Peças entram no atendimento somente após sua autorização, com garantia conforme o serviço realizado." })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-10 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "mid",
											size: "xl",
											label: "Descrever meu problema"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "reparos-fisicos",
										className: "scroll-mt-24 mt-14",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
											children: "Reparos físicos atendidos"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "flex flex-wrap justify-center gap-2",
											children: REPAIRS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
												className: "rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-foreground",
												children: r
											}, r))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "sintomas",
										className: "scroll-mt-24 mt-14 max-w-[68ch] mx-auto",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-2xl md:text-3xl font-bold mb-3",
												children: "Quando pedir suporte"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground mb-4",
												children: "Se algum destes sinais aparece com frequência, vale acionar avaliação técnica antes que o problema evolua:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "list-disc pl-5 space-y-1 text-foreground/85",
												children: SYMPTOMS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: s }, s))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-4 text-sm text-muted-foreground",
												children: [
													"Notebook ou computador lento?",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: "/problemas/computador-lento",
														className: "underline text-secondary",
														children: "Veja sinais e causas possíveis"
													}),
													"."
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: [
													"Notebook não liga ou a tela fica preta?",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
														href: "/problemas/notebook-nao-liga",
														className: "underline text-secondary",
														children: "Veja sinais e causas possíveis"
													}),
													"."
												]
											})
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "marcas",
						className: "scroll-mt-24 py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8",
									children: "Marcas que Atendemos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-4",
									children: [
										"Dell",
										"HP",
										"Lenovo",
										"Asus",
										"Acer",
										"Samsung",
										"LG",
										"Apple MacBook",
										"Sony Vaio",
										"Positivo"
									].map((brand, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-card px-4 py-2 rounded-full text-foreground font-medium border border-border/50",
										children: brand
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: "Notebook com problema?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Orçamento gratuito e sem compromisso"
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
};
var SplitComponent = ManutencaoNotebook;
//#endregion
export { SplitComponent as component };
