import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, P as ShieldCheck, Z as Receipt, zn as CircleX } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/precos-e-politicas-DorErhLX.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/precos-e-politicas`;
var ACEITE = [
	"Equipamento com defeito descrito e comprovado por fotos ou vídeo curto enviados na triagem.",
	"Endereço dentro da área atendida: Curitiba e região metropolitana (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo, Piraquara).",
	"Escopo autorizado por escrito antes de qualquer execução, com valor e prazo de diagnóstico informados.",
	"Acesso seguro ao local e ao ponto de energia/rede necessário para o serviço.",
	"Responsável presente (maior de 18 anos) durante a visita técnica."
];
var RECUSA = [
	"Pedido sem foto ou vídeo do problema — a triagem com mídia é obrigatória para evitar visita perdida.",
	"Equipamento com intervenção anterior malfeita cujo risco de perda total não pode ser assumido; nesses casos o diagnóstico é informativo, sem garantia.",
	"Peça fornecida pelo cliente sem procedência comprovada (a garantia passa a cobrir apenas a mão de obra).",
	"Local sem condições mínimas de segurança elétrica, estrutural ou de acesso.",
	"Solicitação de execução sem aprovação prévia do orçamento ou sem registro de ordem de serviço.",
	"Serviço fora do escopo técnico atendido — nesse caso indicamos a especialidade correta sem cobrar nada."
];
var GARANTIA = [
	"90 dias de garantia sobre o serviço executado, contados da data de conclusão registrada na ordem de serviço.",
	"Peças substituídas seguem a garantia do fabricante, comprovada por nota ou registro na ordem de serviço.",
	"A garantia cobre a reincidência do mesmo defeito, no mesmo equipamento e no mesmo escopo autorizado.",
	"Não cobre: mau uso, queda, líquidos, surto elétrico posterior, violação por terceiros ou desgaste natural.",
	"Acionamento da garantia é gratuito: basta informar o protocolo da ordem de serviço pelo WhatsApp."
];
var COBRANCA = [
	"Orçamento pelo WhatsApp: 100% gratuito, sem compromisso.",
	"Visita técnica presencial: R$ 99,99 por até 30 minutos — abatida integralmente do valor final se o serviço for aprovado.",
	"Reparos de bancada: taxa de diagnóstico de R$ 99,99, também abatida na aprovação; conserto autorizado a partir de R$ 299,99.",
	"Nenhum valor adicional é cobrado sem nova autorização por escrito."
];
var FAQS = [
	{
		q: "Quando o serviço pode ser recusado?",
		a: "Quando não há mídia do problema na triagem, quando o local não oferece condições de segurança, quando a peça fornecida pelo cliente não tem procedência ou quando o serviço está fora da nossa especialidade. Nesses casos explicamos o motivo e, quando possível, indicamos o caminho correto sem custo."
	},
	{
		q: "O orçamento é cobrado?",
		a: "Orçamento pelo WhatsApp é 100% gratuito. Só existe cobrança quando há deslocamento: a visita técnica custa R$ 99,99 por até 30 minutos e é abatida integralmente do valor final caso o serviço seja aprovado."
	},
	{
		q: "Qual é o prazo de garantia?",
		a: "São 90 dias de garantia sobre o serviço executado, contados da conclusão registrada na ordem de serviço. Peças trocadas mantêm a garantia do fabricante."
	},
	{
		q: "A garantia cobre qualquer problema que aparecer depois?",
		a: "A garantia cobre a reincidência do mesmo defeito, no mesmo equipamento e dentro do escopo autorizado. Não cobre mau uso, queda, contato com líquidos, surto elétrico posterior, violação por terceiros ou desgaste natural."
	},
	{
		q: "Como aciono a garantia?",
		a: "Informe o protocolo da ordem de serviço pelo WhatsApp. O acionamento é gratuito e o retorno é priorizado na agenda técnica."
	},
	{
		q: "Posso fornecer a peça?",
		a: "Pode. Nesse caso a garantia cobre apenas a mão de obra, porque não temos como responder pela procedência e pela qualidade da peça fornecida pelo cliente."
	}
];
var PrecosEPoliticas = () => {
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQS.map((f) => ({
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
				name: "Preços",
				item: `${SITE}/precos`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Preços e políticas",
				item: URL
			}
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Preços e Políticas: Aceite, Recusa e Garantia | Mestre" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Critérios de aceite e recusa de serviço, política de cobrança e escopo da garantia de 90 dias em Curitiba e região — tudo claro antes de você chamar pelo WhatsApp."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "keywords",
				content: "politica de garantia assistencia tecnica curitiba, criterios de aceite de servico, taxa de visita tecnica, orcamento gratuito whatsapp"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:title",
				content: "Preços e políticas: aceite, recusa e garantia"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: "Critérios de aceite e recusa, cobrança transparente e escopo da garantia de 90 dias."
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
				children: JSON.stringify(faqSchema)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumbSchema)
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
			name: "Mestre dos Serviços",
			description: "Políticas de atendimento, critérios de aceite e recusa e escopo de garantia dos serviços técnicos em Curitiba e região metropolitana.",
			city: "Curitiba",
			url: URL
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
												name: "Preços",
												href: "/precos"
											},
											{
												name: "Preços e políticas",
												href: "/precos-e-politicas"
											}
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-3xl md:text-4xl font-bold max-w-3xl",
										children: "Preços e políticas: critérios de aceite, recusa e garantia"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 max-w-2xl text-primary-foreground/85",
										children: "Tudo o que define se aceitamos o serviço, quanto custa e o que a garantia cobre — por escrito, antes de você mandar a primeira mensagem."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "hero",
											defaultService: "Orçamento com política de garantia",
											variant: "hero",
											size: "lg",
											showNotice: true
										})
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "py-12 md:py-16",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container grid gap-6 md:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border bg-card p-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "flex items-center gap-2 text-xl font-bold text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "h-5 w-5 text-primary",
												"aria-hidden": "true"
											}), "Critérios de aceite"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-4 space-y-3 text-sm text-muted-foreground",
											children: ACEITE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "mt-1 text-primary",
													children: "•"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
											}, item))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border bg-card p-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "flex items-center gap-2 text-xl font-bold text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
												className: "h-5 w-5 text-destructive",
												"aria-hidden": "true"
											}), "Critérios de recusa"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-4 space-y-3 text-sm text-muted-foreground",
											children: RECUSA.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "mt-1 text-destructive",
													children: "•"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
											}, item))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border bg-card p-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "flex items-center gap-2 text-xl font-bold text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, {
													className: "h-5 w-5 text-primary",
													"aria-hidden": "true"
												}), "Como funciona a cobrança"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-4 space-y-3 text-sm text-muted-foreground",
												children: COBRANCA.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: "mt-1 text-primary",
														children: "•"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
												}, item))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-4 text-sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: "/precos",
													className: "underline font-semibold",
													children: "Ver a tabela de preços completa"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "rounded-xl border bg-card p-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "flex items-center gap-2 text-xl font-bold text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
													className: "h-5 w-5 text-primary",
													"aria-hidden": "true"
												}), "Escopo da garantia"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-4 space-y-3 text-sm text-muted-foreground",
												children: GARANTIA.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														className: "mt-1 text-primary",
														children: "•"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
												}, item))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-4 text-sm",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: "/acompanhar-os",
													className: "underline font-semibold",
													children: "Acompanhar ordem de serviço"
												})
											})
										]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "py-12 md:py-16 bg-muted/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-3xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-2xl font-bold text-foreground",
										children: "Perguntas frequentes"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-6 space-y-5",
										children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border bg-card p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-foreground",
												children: f.q
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted-foreground",
												children: f.a
											})]
										}, f.q))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-8",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "final",
											defaultService: "Orçamento com política de garantia",
											showNotice: true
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
		})
	] });
};
var SplitComponent = PrecosEPoliticas;
//#endregion
export { SplitComponent as component };
