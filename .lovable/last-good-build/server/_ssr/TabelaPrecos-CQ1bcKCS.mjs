import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { a as SERVICE_PRICE_CATALOG, n as PRICE_CATEGORY_LABEL, s as startingAt, t as PRICE_CATEGORIES } from "./servicePriceCatalog-RRX0FYIL.mjs";
import { t as PriceDisclaimer } from "./PriceDisclaimer-C_t7RZvL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TabelaPrecos-CQ1bcKCS.js
var import_jsx_runtime = require_jsx_runtime();
var GROUP_META = {
	"montagem-moveis": {
		href: "/montagem-moveis",
		ctaService: "Montagem de móveis",
		intro: "Valores iniciais por peça (mão de obra). Móveis planejados são cobrados por m². Envie foto do manual ou da caixa pelo WhatsApp para fechar o orçamento."
	},
	eletrica: {
		href: "/eletrica",
		ctaService: "Eletricista",
		intro: "Eletricistas com NR-10. Valor inicial por serviço/ponto — material (cabo, disjuntor, tomada) cobrado à parte com nota fiscal. Serviços rápidos em até 30 minutos; emergências com janela de 2h e plantão 24h."
	},
	hidraulica: {
		href: "/hidraulica",
		ctaService: "Encanador / hidráulica",
		intro: "Desentupimentos, vazamentos e trocas de louças e metais. Valor inicial de mão de obra; peças à parte. Emergência com vazamento ativo tem janela de 2h."
	},
	"assistencia-tecnica": {
		href: "/assistencia-tecnica",
		ctaService: "Assistência técnica",
		intro: "Reparo em domicílio para TVs acima de 42\" e eletrodomésticos maiores. Coleta em bancada para eletrônicos portáteis. Peças cobradas à parte."
	},
	pintura: {
		href: "/pintura",
		ctaService: "Pintura",
		intro: "Valor inicial de R$ 19,99/m² em pintura interna (duas demãos, mão de obra). Medição confirmada no local; tinta e material à parte. Retoques rápidos a partir de R$ 99,99 por até 30 minutos."
	},
	"interfone-cftv": {
		href: "/interfones",
		ctaService: "Interfone e CFTV",
		intro: "Instalação e reparo de interfones, vídeo porteiros, fechaduras eletrônicas e câmeras. Valor inicial por ponto; equipamento e cabos à parte."
	},
	"redes-cabeamento": {
		href: "/rede-wifi",
		ctaService: "Redes e Wi-Fi",
		intro: "Passagem de cabos, pontos de rede, roteadores, mesh e organização de rack. Valor inicial por ponto ou metro em infraestrutura existente."
	},
	"ar-condicionado": {
		href: "/ar-condicionado",
		ctaService: "Ar-condicionado",
		intro: "Limpeza, higienização, instalação, recarga de gás e PMOC. Valor inicial por equipamento; tubulação adicional e suportes à parte."
	},
	informatica: {
		href: "/informatica",
		ctaService: "Informática",
		intro: "Formatação, limpeza, upgrades e reparo de placas em bancada. Valor inicial de mão de obra, com laudo antes de qualquer aprovação de peça."
	},
	"marido-de-aluguel": {
		href: "/marido-de-aluguel",
		ctaService: "Marido de aluguel",
		intro: "Pequenos reparos e serviços gerais. Acionamento mínimo de R$ 99,99 por até 30 minutos, com hora técnica adicional quando o serviço se estende."
	}
};
var groups = PRICE_CATEGORIES.filter((c) => SERVICE_PRICE_CATALOG.some((i) => i.category === c)).map((category) => ({
	title: PRICE_CATEGORY_LABEL[category],
	slug: category,
	href: GROUP_META[category].href,
	intro: GROUP_META[category].intro,
	ctaService: GROUP_META[category].ctaService,
	rows: SERVICE_PRICE_CATALOG.filter((i) => i.category === category).map(({ item, price, note }) => ({
		item,
		price,
		note
	}))
}));
var TabelaPrecos = () => {
	const url = "https://www.mestredosservicos.com.br/tabela-de-precos";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Tabela de Preços | Serviços por item — Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Tabela de preços de referência por item: montagem de móveis, assistência técnica de TV Smart, eletricista, ar-condicionado e mais. A partir de R$ 99,99. Curitiba e RMC."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Tabela de Preços | Mestre dos Serviços"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "FAQPage",
						mainEntity: [
							{
								"@type": "Question",
								name: "Os preços da tabela já são finais?",
								acceptedAnswer: {
									"@type": "Answer",
									text: "Os valores da tabela são de referência (mão de obra a partir de). O orçamento final é confirmado por escrito no WhatsApp após envio de fotos/vídeos do local ou equipamento — obrigatório para todo atendimento."
								}
							},
							{
								"@type": "Question",
								name: "Tem taxa de deslocamento em Curitiba e Região Metropolitana?",
								acceptedAnswer: {
									"@type": "Answer",
									text: "Não cobramos deslocamento em Curitiba e nos bairros centrais de São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Bairros distantes podem ter taxa reduzida informada antes do agendamento."
								}
							},
							{
								"@type": "Question",
								name: "Como funciona o cancelamento?",
								acceptedAnswer: {
									"@type": "Answer",
									text: "Cancelamento em até 24 horas após a coleta/agendamento mantém o valor de R$ 99,99 (diagnóstico). Após 24h, o valor mínimo passa para R$ 299,99 conforme os Termos de Orçamento."
								}
							}
						]
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-14 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: "Tabela de preços por item"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-lg mb-6",
									children: "Valores de referência da mão de obra em Curitiba e Região Metropolitana. O orçamento final é sempre confirmado por escrito no WhatsApp após envio obrigatório de fotos/vídeos."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Consulta de preços",
										defaultCity: "Curitiba",
										placement: "hero",
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-muted/40 border-b border-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-3 font-semibold",
								children: "Ir direto para:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `#${g.slug}`,
									className: "inline-flex items-center rounded-full border border-border/60 bg-card px-4 py-1.5 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition",
									children: g.title
								}, g.slug))
							})]
						})
					}),
					groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: g.slug,
						className: "py-14 bg-background border-b border-border/40 scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-3",
									children: g.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mb-6 leading-relaxed",
									children: g.intro
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-hidden rounded-2xl border border-border/60 bg-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-muted/50 text-xs md:text-sm uppercase tracking-wide text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3",
													children: "Item / serviço"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3",
													children: "Valor inicial"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3 hidden md:table-cell",
													children: "Observação"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "text-sm",
											children: g.rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t border-border/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 font-medium text-foreground",
														children: row.item
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 text-primary font-semibold",
														children: startingAt(row.price)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 text-muted-foreground hidden md:table-cell",
														children: row.note ?? "—"
													})
												]
											}, i))
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceDisclaimer, { className: "mt-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: g.ctaService,
										defaultCity: "Curitiba",
										placement: "mid",
										variant: "default",
										size: "lg"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: g.href,
										className: "text-sm text-primary underline underline-offset-4 hover:text-primary/80",
										children: ["Ver página completa de ", g.title.toLowerCase()]
									})]
								})
							]
						})
					}, g.slug)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl text-sm text-muted-foreground leading-relaxed space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: "Política de valores:"
								}),
								" ",
								"Diagnóstico/visita técnica: R$ 99,99 (até 30 min). Valor mínimo por atendimento: R$ 99,99. Cancelamento em até 24h após a coleta: R$ 99,99. Após 24h: R$ 299,99."
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Preços informados são de mão de obra. Peças e materiais são orçados à parte com nota fiscal. Consulte os",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento",
									className: "underline text-primary",
									children: "Termos de Orçamento"
								}),
								" ",
								"e nossa",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/garantias",
									className: "underline text-primary",
									children: "política de garantias"
								}),
								"."
							] })]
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
export { TabelaPrecos as default };
