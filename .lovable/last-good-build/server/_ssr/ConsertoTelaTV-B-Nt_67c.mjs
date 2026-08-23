import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, Ot as MapPin, b as Truck, kn as DollarSign, r as Wrench, v as Tv, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConsertoTelaTV-BGp3ZrIs.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/conserto-tela-tv`;
var DEFEITOS = [
	{
		titulo: "Tela trincada ou quebrada",
		desc: "Impacto, queda ou pressão pontual no painel. A maioria dos casos exige troca da tela completa."
	},
	{
		titulo: "Manchas escuras (mancha de tinta)",
		desc: "Pancada interna no painel LCD/LED. Não tem reparo localizado — é necessária troca da tela."
	},
	{
		titulo: "Linhas verticais ou horizontais",
		desc: "Falha no T-CON, no flat cable ou no painel. Em alguns casos resolve trocando o cabo, em outros, a tela."
	},
	{
		titulo: "Tela preta com som",
		desc: "Backlight (LEDs internos) queimados ou inversor com defeito. Reparo possível sem trocar o painel."
	},
	{
		titulo: "Imagem 'fantasma' ou queimada",
		desc: "Comum em TVs OLED e plasmas antigas. Em LED é falha do painel — orçamento direto da peça."
	},
	{
		titulo: "Listras coloridas, pixels mortos",
		desc: "Defeito do painel ou do conversor. Avaliamos se compensa o reparo ou substituição."
	},
	{
		titulo: "Touch sem resposta (Smart TV touch)",
		desc: "Digitalizador descalibrado ou trincado. Fazemos a troca do digitalizador quando disponível."
	},
	{
		titulo: "Tela acende e apaga (piscando)",
		desc: "Geralmente fonte ou capacitor da placa de potência. Não envolve troca de tela na maioria dos casos."
	}
];
var MARCAS = [
	"Samsung",
	"LG",
	"Sony",
	"Philips",
	"TCL",
	"AOC",
	"Philco",
	"Panasonic",
	"Toshiba",
	"Semp",
	"Multilaser",
	"JVC"
];
var PRECOS = [
	{
		servico: "Coleta + diagnóstico + orçamento",
		preco: "R$ 99,99",
		obs: "Sem compromisso. Se aprovar o conserto, este valor entra como entrada."
	},
	{
		servico: "Reparo mínimo pré-aprovado",
		preco: "A partir de R$ 299,99",
		obs: "Cobre mão de obra básica + revisão. Peças orçadas separadamente."
	},
	{
		servico: "Troca de backlight (LEDs)",
		preco: "R$ 450 – R$ 900",
		obs: "Varia por polegada (32\" a 75\") e marca."
	},
	{
		servico: "Troca de placa T-CON / fonte",
		preco: "R$ 350 – R$ 700",
		obs: "Placa nova ou recondicionada testada."
	},
	{
		servico: "Troca de tela (painel completo)",
		preco: "Sob orçamento",
		obs: "Em geral só compensa em TVs acima de 55\" ou modelos premium. Avaliamos custo-benefício honestamente."
	}
];
var FAQ = [
	{
		q: "Quanto custa a coleta da TV em Curitiba?",
		a: "A coleta + diagnóstico + orçamento custa R$ 99,99 e é sem compromisso. Se você aprovar o conserto, esse valor é abatido na entrada do serviço."
	},
	{
		q: "Qual o valor mínimo do conserto?",
		a: "O reparo mínimo pré-aprovado é de R$ 299,99. Esse valor cobre a mão de obra básica e a revisão. Peças (backlight, T-CON, fonte, painel) são orçadas à parte e só são compradas após sua aprovação."
	},
	{
		q: "Quanto tempo leva o conserto?",
		a: "O prazo padrão é de 15 a 60 dias úteis, dependendo da disponibilidade da peça (especialmente painel/tela e backlight de modelos antigos)."
	},
	{
		q: "Vale a pena trocar a tela da TV?",
		a: "Na maioria das TVs LED de 32\" a 50\", o painel custa próximo a uma TV nova. Em TVs OLED, 4K acima de 55\" e modelos premium pode compensar. Damos o orçamento real e você decide com transparência."
	},
	{
		q: "Vocês dão garantia no serviço?",
		a: "Sim. 90 dias de garantia em mão de obra (CDC) e a garantia da peça conforme o fornecedor (geralmente 90 dias)."
	},
	{
		q: "Atendem qual região?",
		a: "Coleta e entrega em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Outras cidades sob consulta."
	},
	{
		q: "E se eu não aprovar o orçamento?",
		a: "Você paga apenas os R$ 99,99 da coleta + diagnóstico e devolvemos a TV nas mesmas condições, sem cobrar mão de obra."
	}
];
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
			name: "Assistência Técnica",
			item: `${SITE}/assistencia-tecnica`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Conserto de Tela de TV",
			item: URL
		}
	]
};
var service = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Conserto de Tela de TV (LED, LCD, OLED, Smart TV)",
	serviceType: "Conserto de TV — tela, display, backlight e placas",
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Curitiba",
			addressRegion: "PR",
			addressCountry: "BR"
		}
	},
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	],
	offers: {
		"@type": "Offer",
		priceCurrency: "BRL",
		price: "90.00",
		description: "Coleta + diagnóstico + orçamento sem compromisso. Reparo mínimo pré-aprovado a partir de R$ 299,99."
	}
};
var faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQ.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
};
var wppUrl = `https://wa.me/5541997452053?text=${encodeURIComponent("Olá! Preciso de orçamento para conserto de tela/display de TV. Modelo, marca e defeito:")}`;
var ConsertoTelaTV = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Tela de TV Curitiba | LED, LCD, Smart TV — R$ 90 diagnóstico" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Conserto de tela e display de TV em Curitiba e região. Diagnóstico R$ 90, reparo a partir de R$ 300. Prazo 15 a 60 dias úteis. LED, LCD, OLED, Smart TV."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:title",
				content: "Conserto de Tela de TV Curitiba | Diagnóstico R$ 90"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: "Tela trincada, manchas, linhas, backlight, T-CON. Orçamento sem compromisso e garantia escrita."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:url",
				content: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(service)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(faqSchema)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumb)
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-12 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tv, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: "Assistência Técnica de TV"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: "Conserto de Tela e Display de TV em Curitiba"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto",
								children: [
									"Tela trincada, manchas escuras, linhas, backlight queimado, T-CON ou fonte com defeito. Diagnóstico honesto, orçamento ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-secondary",
										children: "sem compromisso (R$ 90)"
									}),
									" e reparo a partir de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-secondary",
										children: "R$ 300"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col sm:flex-row gap-3 justify-center items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: "Assistência Técnica (eletrodomésticos)",
									label: "Pedir orçamento no WhatsApp",
									size: "lg",
									noticeClassName: "text-primary-foreground/70"
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-5xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Coleta + diagnóstico"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "R$ 99,99 — sem compromisso. Abatido se aprovar o conserto."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Reparo a partir de R$ 300"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Mínimo pré-aprovado de mão de obra. Peças orçadas à parte."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Prazo: 15 a 60 dias úteis"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Depende da disponibilidade da peça (painel, backlight, T-CON)."
										})
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "defeitos",
					className: "py-12 bg-background scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Defeitos comuns em telas de TV que consertamos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: DEFEITOS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 p-4 bg-muted/40 rounded-xl border card-lift",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold text-sm md:text-base",
									children: d.titulo
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs md:text-sm text-muted-foreground mt-0.5",
									children: d.desc
								})] })]
							}, d.titulo))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "precos",
					className: "py-12 bg-muted/30 scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Preços e prazos do conserto de TV"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground mb-6 text-sm",
								children: [
									"Valores de referência para Curitiba e região. O orçamento final é fechado após o diagnóstico e ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "sempre aprovado por você antes da execução" }),
									", conforme o Código de Defesa do Consumidor."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl border overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Serviço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Valor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3 hidden md:table-cell",
												children: "Observação"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PRECOS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-medium",
												children: p.servico
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-secondary font-semibold whitespace-nowrap",
												children: p.preco
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-muted-foreground hidden md:table-cell",
												children: p.obs
											})
										]
									}, p.servico)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Política transparente:" }),
										" nenhuma peça é trocada sem sua aprovação por escrito (WhatsApp). Se desistir do conserto após o diagnóstico, você paga apenas os R$ 90 da coleta. Veja os",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento-pre-aprovado",
											className: "underline font-medium",
											children: "Termos completos"
										}),
										"."
									]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl md:text-2xl font-bold mb-4",
							children: "Atendemos todas as marcas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: MARCAS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-3 py-1.5 bg-muted rounded-full text-sm",
								children: m
							}, m))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "faq",
					className: "py-12 bg-muted/30 scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Perguntas frequentes — Conserto de tela de TV"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "border rounded-xl p-4 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "font-semibold cursor-pointer",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted-foreground text-sm",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-3 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-secondary" }), " Área de coleta e entrega"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-3 text-sm",
								children: "Atendemos em domicílio para coleta e entrega da TV em:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									{
										c: "Curitiba",
										to: "/conserto-tv-curitiba"
									},
									{
										c: "São José dos Pinhais",
										to: "/conserto-tv-sao-jose-dos-pinhais"
									},
									{
										c: "Pinhais",
										to: "/conserto-tv-pinhais"
									},
									{
										c: "Colombo",
										to: "/conserto-tv-colombo"
									},
									{
										c: "Araucária",
										to: "/araucaria"
									},
									{
										c: "Campo Largo",
										to: "/campo-largo"
									}
								].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: x.to,
									className: "px-3 py-1.5 bg-muted hover:bg-secondary/30 transition-colors rounded-full text-sm",
									children: ["📍 ", x.c]
								}, x.c))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Sua TV com tela trincada, manchada ou apagando?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-5",
								children: "Diagnóstico em até 24h após a coleta. Orçamento sem compromisso por R$ 99,99."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: wppUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "default",
									size: "xl",
									className: "cta-shine gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Pedir orçamento agora"]
								})
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
//#endregion
export { ConsertoTelaTV as t };
