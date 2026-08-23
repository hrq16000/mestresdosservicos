import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { t as InternalLinkHub } from "./InternalLinkHub-CuaExtEz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/como-funciona-DXSej9vL.js
var import_jsx_runtime = require_jsx_runtime();
var CANONICAL = "https://www.mestredosservicos.com.br/como-funciona";
var STEPS = [
	{
		name: "Encontre o preço de referência",
		text: "Consulte a tabela de preços e as páginas de cada serviço para ver valores de referência, o que está incluso e as condições de orçamento antes de qualquer contato."
	},
	{
		name: "Confirme a cobertura no seu bairro",
		text: "Verifique em áreas atendidas se o seu bairro ou cidade já tem atendimento confirmado em Curitiba e Região Metropolitana."
	},
	{
		name: "Envie fotos ou vídeos na triagem",
		text: "A triagem com mídia é obrigatória. Ela evita visita desnecessária, acelera o diagnóstico e deixa o orçamento mais preciso."
	},
	{
		name: "Receba escopo, prazo e valor por escrito",
		text: "Enviamos pelo WhatsApp o escopo do serviço, a janela de atendimento e o valor de referência. Só há deslocamento após o seu aceite."
	},
	{
		name: "Execução e garantia",
		text: "O profissional executa o serviço aprovado e você recebe o registro do atendimento, com garantia conforme o escopo contratado."
	}
];
var FAQ = [
	{
		q: "Como vocês definem o preço do meu atendimento?",
		a: "Partimos do valor de referência da modalidade (serviço rápido de até 30 minutos a partir de R$ 99,99) e ajustamos conforme escopo, materiais e distância. Qualquer variação é informada por escrito antes do agendamento."
	},
	{
		q: "Preciso mesmo enviar fotos ou vídeos antes?",
		a: "Sim. A triagem com mídia é obrigatória em todos os pedidos, porque é ela que permite diagnóstico preliminar, escolha do profissional certo e orçamento sem surpresas."
	},
	{
		q: "Em quanto tempo consigo atendimento?",
		a: "Depende da agenda do dia, do tipo de serviço e da distância. Após a triagem informamos a janela possível antes de fechar o orçamento — nunca prometemos prazo sem confirmar disponibilidade."
	},
	{
		q: "Como escolho entre serviço rápido e orçamento sob medida?",
		a: "Ajustes pontuais costumam caber na janela de até 30 minutos. Serviços mais longos, projetos e reparos técnicos avançados entram como orçamento aprovado previamente."
	},
	{
		q: "Vocês atendem empresas e condomínios?",
		a: "Sim. Além do atendimento residencial, há rotina com síndicos e gestores prediais, com manutenção preventiva e contratos recorrentes."
	}
];
var SCHEMA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "HowTo",
			"@id": `${CANONICAL}#howto`,
			name: "Como funciona o atendimento da Mestre dos Serviços",
			description: "Passo a passo para consultar preços, confirmar cobertura por bairro, fazer a triagem com fotos e aprovar o orçamento antes do atendimento.",
			totalTime: "PT15M",
			step: STEPS.map((step, index) => ({
				"@type": "HowToStep",
				position: index + 1,
				name: step.name,
				text: step.text
			}))
		},
		{
			"@type": "FAQPage",
			"@id": `${CANONICAL}#faq`,
			mainEntity: FAQ.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.a
				}
			}))
		},
		{
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Como funciona",
				item: CANONICAL
			}]
		}
	]
};
var ComoFunciona = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Como funciona: preços, triagem e agendamento | Mestre dos Serviços" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Passo a passo do atendimento em Curitiba e região: consulta de preços de referência, confirmação de bairro, triagem com fotos, orçamento por escrito e garantia."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Como funciona o atendimento | Mestre dos Serviços"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:description",
		content: "Preços de referência, cobertura por bairro, triagem obrigatória com fotos e orçamento aprovado antes do deslocamento."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:url",
		content: CANONICAL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:type",
		content: "website"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "twitter:card",
		content: "summary_large_image"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(SCHEMA)
	})
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col bg-background",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container mx-auto max-w-4xl px-4 py-10 md:py-14",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
								className: "mb-4",
								items: [{
									name: "Início",
									href: "/"
								}, { name: "Como funciona" }]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
								children: "Processo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 font-display text-2xl font-bold leading-tight text-foreground md:text-4xl",
								children: "Como funciona o atendimento, do preço ao serviço executado"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-3xl text-sm text-muted-foreground md:text-base",
								children: "Um fluxo simples e transparente: você consulta os valores de referência, confirma a cobertura no seu bairro, envia fotos ou vídeos na triagem e só aprova depois de receber escopo, prazo e valor por escrito."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "hero",
									surface: "como_funciona_hero",
									label: "Começar minha triagem pelo WhatsApp",
									showNotice: true
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "container mx-auto max-w-4xl px-4 py-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-bold text-foreground md:text-2xl",
							children: "Passo a passo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-6 space-y-4",
							children: STEPS.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-4 rounded-lg border border-border bg-card p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground",
									children: index + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-semibold text-card-foreground",
									children: step.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: step.text
								})] })]
							}, step.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 rounded-lg border border-border bg-muted/20 p-4 text-sm text-muted-foreground",
							children: [
								"Comece por",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/precos",
									className: "font-semibold underline underline-offset-2",
									children: "preços de serviços em Curitiba"
								}),
								",",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/tabela-de-precos",
									className: "font-semibold underline underline-offset-2",
									children: "tabela de preços completa"
								}),
								" ",
								"ou confira",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/areas-atendidas",
									className: "font-semibold underline underline-offset-2",
									children: "áreas atendidas em Curitiba e região"
								}),
								". Para voltar ao início, acesse a",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/",
									className: "font-semibold underline underline-offset-2",
									children: "página inicial"
								}),
								"."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-t border-border bg-muted/20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container mx-auto max-w-4xl px-4 py-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold text-foreground md:text-2xl",
								children: "Perguntas frequentes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 divide-y divide-border rounded-lg border border-border bg-card",
								children: FAQ.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer list-none text-sm font-semibold text-card-foreground md:text-base",
										children: item.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: item.a
									})]
								}, item.q))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									surface: "como_funciona_faq",
									label: "Solicitar orçamento pelo WhatsApp",
									showNotice: true
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "container mx-auto max-w-4xl px-4 py-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLinkHub, {})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/como-funciona" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
var SplitComponent = ComoFunciona;
//#endregion
export { SplitComponent as component };
