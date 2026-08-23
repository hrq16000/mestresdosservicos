import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Ln as ClipboardCheck, P as ShieldCheck, l as Wallet } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as InformaticaClusterLinks } from "./InformaticaClusterLinks-CvVqrENb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/como-escolher-tecnico-preco-prazo-BETke4NT.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/como-escolher-tecnico-preco-prazo`;
var CRITERIOS = [
	{
		icon: Wallet,
		title: "Preço: compare escopo, não só o número",
		body: ["Orçamento baixo sem escopo escrito costuma virar aditivo no meio do serviço. Antes de comparar valores, exija a mesma lista de itens: diagnóstico, mão de obra, peças, deslocamento e garantia.", "Na nossa tabela, serviços rápidos partem de R$ 99,99 por 30 minutos e reparos com bancada são orçados após triagem, sempre com autorização prévia."],
		link: {
			to: "/precos",
			label: "Ver tabela de preços"
		}
	},
	{
		icon: Clock,
		title: "Prazo: pergunte pelo prazo de diagnóstico",
		body: ["Prazo de conclusão depende de peça. O que dá para prometer com honestidade é o prazo de diagnóstico — quanto tempo até você receber escopo e valor.", "Serviços em domicílio costumam ser resolvidos na mesma visita; casos de bancada seguem coleta com diagnóstico e retorno por escrito."],
		link: {
			to: "/como-funciona",
			label: "Como funciona o atendimento"
		}
	},
	{
		icon: ShieldCheck,
		title: "Garantia e responsabilidade",
		body: ["Peça a garantia por escrito e verifique se ela cobre a peça, a mão de obra ou ambas. Serviço sem ordem de serviço registrada é serviço sem rastreio.", "Toda execução aqui gera ordem de serviço consultável, com escopo autorizado e histórico do atendimento."],
		link: {
			to: "/acompanhar-os",
			label: "Acompanhar ordem de serviço"
		}
	},
	{
		icon: ClipboardCheck,
		title: "Triagem antes do orçamento",
		body: ["Profissional que dá preço fechado sem ver o equipamento está chutando. Fotos e vídeos do cenário reduzem erro de orçamento e evitam visita perdida.", "Por isso a triagem por WhatsApp com mídia é obrigatória: encurta o diagnóstico e mantém o valor previsível."],
		link: {
			to: "/guia-tecnico-informatica",
			label: "Guia técnico de diagnóstico"
		}
	}
];
var COMPARATIVO = [
	{
		criterio: "Orçamento",
		ruim: "Valor verbal, sem escopo",
		bom: "Escopo escrito com peças, mão de obra e garantia"
	},
	{
		criterio: "Prazo",
		ruim: "“Amanhã fica pronto”",
		bom: "Prazo de diagnóstico definido e prazo de peça informado"
	},
	{
		criterio: "Registro",
		ruim: "Sem ordem de serviço",
		bom: "OS numerada e consultável"
	},
	{
		criterio: "Dados",
		ruim: "Formata sem backup",
		bom: "Backup verificado antes de qualquer instalação"
	},
	{
		criterio: "Peças",
		ruim: "Origem não informada",
		bom: "Peça identificada e garantia declarada"
	}
];
var FAQ = [
	{
		q: "Como comparar orçamentos de técnicos de informática?",
		a: "Coloque os orçamentos na mesma base: diagnóstico, mão de obra, peça, deslocamento, prazo e garantia. Diferenças grandes quase sempre aparecem porque um dos orçamentos deixou algum desses itens de fora."
	},
	{
		q: "O mais barato costuma sair mais caro?",
		a: "Sai mais caro quando o valor inicial não inclui diagnóstico ou peça e vira aditivo depois. Um orçamento levemente maior com escopo completo e garantia declarada normalmente custa menos no total."
	},
	{
		q: "Qual prazo é razoável para um conserto?",
		a: "Serviços em domicílio, como formatação, limpeza e configuração de rede, costumam ser resolvidos na mesma visita. Reparos de bancada dependem de peça e devem ter, no mínimo, prazo de diagnóstico informado por escrito."
	},
	{
		q: "Preciso pagar pelo diagnóstico?",
		a: "Depende do tipo de serviço. Casos resolvidos na visita entram no valor do atendimento; casos de bancada com coleta têm diagnóstico orçado antes, e você autoriza ou não a continuidade."
	},
	{
		q: "Como saber se o técnico é confiável?",
		a: "Procure registro do atendimento, garantia por escrito, endereço e canal de contato estáveis e disposição para explicar o problema. Recusa em registrar a ordem de serviço é o principal sinal de alerta."
	}
];
var ComoEscolherTecnico = () => {
	const faqSchema = {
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
				name: "TI & Informática",
				item: `${SITE}/informatica`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Como escolher o profissional pelo preço e prazo",
				item: URL
			}
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Como Escolher o Profissional pelo Preço e Prazo | Guia" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Guia comparativo para escolher técnico em Curitiba: como comparar orçamento, prazo de diagnóstico, garantia por escrito e registro de ordem de serviço antes de contratar."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "como escolher tecnico de informatica, comparar orcamento conserto, prazo de conserto, garantia de servico curitiba"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Como escolher o profissional pelo preço e prazo"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Compare orçamento, prazo, garantia e registro antes de contratar um técnico."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "article"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "TechArticle",
				headline: "Como escolher o profissional pelo preço e prazo",
				description: "Guia comparativo para avaliar orçamento, prazo, garantia e registro antes de contratar um técnico em Curitiba e região.",
				inLanguage: "pt-BR",
				author: {
					"@type": "Organization",
					name: "Mestre dos Serviços",
					url: SITE
				},
				publisher: {
					"@type": "Organization",
					name: "Mestre dos Serviços",
					logo: {
						"@type": "ImageObject",
						url: `${SITE}/logo.jpg`
					}
				},
				mainEntityOfPage: {
					"@type": "WebPage",
					"@id": URL
				}
			})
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
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-primary text-primary-foreground py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
									tone: "inverted",
									className: "mb-4",
									items: [
										{
											name: "Início",
											href: "/"
										},
										{
											name: "TI & Informática",
											href: "/informatica"
										},
										{ name: "Como escolher pelo preço e prazo" }
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold max-w-3xl",
									children: "Como escolher o profissional pelo preço e prazo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-primary-foreground/85 max-w-2xl",
									children: "Um comparativo objetivo dos critérios que realmente separam um orçamento honesto de um orçamento que cresce no meio do serviço — aplicável a informática, elétrica, hidráulica e reparos em geral."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										placement: "hero",
										defaultService: "Orçamento comparativo",
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl grid gap-10",
							children: CRITERIOS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary mb-3 flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "h-6 w-6" }),
										" ",
										c.title
									]
								}),
								c.body.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground leading-relaxed mb-3",
									children: p
								}, p)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: c.link.to,
									className: "text-sm text-primary font-semibold hover:underline",
									children: [c.link.label, " →"]
								})
							] }, c.title))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/40 border-y border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-primary mb-4",
								children: "Comparativo rápido: sinal de alerta x boa prática"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm border border-border rounded-lg overflow-hidden bg-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
											className: "sr-only",
											children: "Comparação entre práticas de risco e boas práticas na contratação de serviço técnico"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-muted",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													scope: "col",
													className: "text-left p-3 font-semibold",
													children: "Critério"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													scope: "col",
													className: "text-left p-3 font-semibold",
													children: "Sinal de alerta"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													scope: "col",
													className: "text-left p-3 font-semibold",
													children: "Boa prática"
												})
											] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: COMPARATIVO.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "border-t border-border align-top",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													scope: "row",
													className: "p-3 text-left font-medium",
													children: row.criterio
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-3 text-muted-foreground",
													children: row.ruim
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "p-3 text-foreground",
													children: row.bom
												})
											]
										}, row.criterio)) })
									]
								})
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary mb-4",
									children: "Perguntas frequentes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-4",
									children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										className: "rounded-lg border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
											className: "cursor-pointer font-semibold text-foreground",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted-foreground leading-relaxed",
											children: f.a
										})]
									}, f.q))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										placement: "final",
										defaultService: "Orçamento comparativo",
										showNotice: true
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InformaticaClusterLinks, {
						currentPath: "/como-escolher-tecnico-preco-prazo",
						limit: 6
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = ComoEscolherTecnico;
//#endregion
export { SplitComponent as component };
