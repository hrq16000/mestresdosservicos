import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { c as trackEstimator } from "./track-BM69EJCD.mjs";
import { Fn as Clock, P as ShieldCheck, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { n as CardContent, t as Card } from "./card-C1lk71_d.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as ContextualServiceLinks } from "./ContextualServiceLinks-Cdw2QzRY.mjs";
import { t as InternalLinkHub } from "./InternalLinkHub-CuaExtEz.mjs";
import { t as PriceSection } from "./PriceSection-JH3-3dtg.mjs";
import { n as HubFAQSection, t as HUB_FAQS } from "./hubFaqs-BracBWiE.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Precos-CBJYsWzp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	{
		id: "servico",
		question: "1. Qual serviço você precisa?",
		hint: "Escolha a área mais próxima do seu problema.",
		options: [
			{
				id: "eletrica",
				label: "Elétrica"
			},
			{
				id: "hidraulica",
				label: "Hidráulica"
			},
			{
				id: "marido-de-aluguel",
				label: "Marido de aluguel / montagem"
			},
			{
				id: "informatica",
				label: "Informática / eletrônicos"
			},
			{
				id: "cftv",
				label: "CFTV, interfone ou alarme"
			}
		]
	},
	{
		id: "escopo",
		question: "2. Qual o tamanho do serviço?",
		hint: "Estimativa inicial — o valor final só é fechado após a triagem com fotos ou vídeos.",
		options: [
			{
				id: "rapido",
				label: "Ajuste rápido (até 30 min)"
			},
			{
				id: "medio",
				label: "Serviço de algumas horas"
			},
			{
				id: "complexo",
				label: "Projeto ou reparo técnico avançado"
			}
		]
	},
	{
		id: "urgencia",
		question: "3. Para quando você precisa?",
		hint: "A janela de atendimento é confirmada por escrito no WhatsApp.",
		options: [
			{
				id: "hoje",
				label: "Hoje / urgente"
			},
			{
				id: "semana",
				label: "Nos próximos dias"
			},
			{
				id: "planejado",
				label: "Posso agendar com calma"
			}
		]
	}
];
var buildResult = (servico, escopo, urgencia) => {
	const urgencyNote = urgencia === "hoje" ? "Prioridade na agenda do dia conforme disponibilidade da equipe." : urgencia === "semana" ? "Agendamento nos próximos dias úteis, com janela confirmada por escrito." : "Agendamento planejado, com melhor janela e preparação de materiais.";
	if (escopo === "rapido") return {
		title: "Serviço Rápido",
		price: "a partir de R$ 99,99",
		window: "até 30 minutos",
		detail: `Melhor opção para ajustes pontuais. ${urgencyNote}`,
		link: "/precos#modalidades"
	};
	if (escopo === "medio") return {
		title: "Serviço Estendido",
		price: "sob orçamento aprovado antes de iniciar",
		window: "acima de 30 minutos",
		detail: `Escopo, prazo e valor enviados por escrito antes do deslocamento. ${urgencyNote}`,
		link: "/tabela-de-precos"
	};
	return {
		title: servico === "informatica" ? "Assistência Premium" : "Projeto técnico sob medida",
		price: "sob diagnóstico técnico",
		window: "prazo definido após triagem",
		detail: `Diagnóstico detalhado antes de qualquer execução, com aceite ou recusa registrados. ${urgencyNote}`,
		link: servico === "informatica" ? "/assistencia-premium" : "/servicos"
	};
};
/**
* Estimativa rápida em 3 perguntas: sugere a modalidade mais adequada
* e encaminha para o WhatsApp com o serviço já pré-selecionado.
*/
var QuickPriceEstimator = () => {
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [showResult, setShowResult] = (0, import_react.useState)(false);
	const servico = answers.servico ?? "";
	const escopo = answers.escopo ?? "";
	const urgencia = answers.urgencia ?? "";
	const complete = Boolean(servico && escopo && urgencia);
	const result = complete ? buildResult(servico, escopo, urgencia) : null;
	const select = (id, value) => {
		setAnswers((prev) => ({
			...prev,
			[id]: value
		}));
		setShowResult(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "estimativa-rapida",
		className: "scroll-mt-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "border-primary/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl md:text-2xl font-bold",
						children: "Estimativa rápida em 3 perguntas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Referência inicial de valor e prazo. O orçamento final é confirmado por escrito após a triagem obrigatória com fotos ou vídeos pelo WhatsApp."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-5",
						children: STEPS.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-semibold text-foreground",
								children: step.question
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: step.hint
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: step.options.map((option) => {
									const active = answers[step.id] === option.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => select(step.id, option.id),
										className: `rounded-full border px-3 py-2 text-sm transition min-h-11 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"}`,
										children: option.label
									}, option.id);
								})
							})
						] }, step.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							disabled: !complete,
							onClick: () => {
								if (!complete) return;
								setShowResult(true);
								trackEstimator({
									surface: "precos_estimativa_rapida",
									label: `${servico}|${escopo}|${urgencia}`,
									service: servico,
									placement: "mid"
								});
							},
							children: "Ver estimativa"
						}), !complete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: "Responda as três perguntas para ver a melhor opção."
						})]
					}),
					showResult && result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 rounded-lg border border-border bg-muted/30 p-4",
						role: "status",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
								children: "Melhor opção para o seu caso"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-lg font-bold text-foreground",
								children: result.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-primary font-semibold",
								children: result.price
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: ["Janela estimada: ", result.window]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: result.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "mid",
									surface: "precos_estimativa_rapida",
									defaultService: servico,
									label: "Confirmar valor no WhatsApp",
									showNotice: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: result.link,
									className: "text-sm font-semibold underline underline-offset-2",
									children: "Ver detalhes desta modalidade"
								})]
							})
						]
					})
				]
			})
		})
	});
};
var TOC = [
	{
		id: "estimativa-rapida",
		label: "Estimativa rápida em 3 perguntas"
	},
	{
		id: "modalidades",
		label: "Modalidades e valores"
	},
	{
		id: "condicoes",
		label: "Condições e políticas"
	},
	{
		id: "tabela-servicos",
		label: "Preços por serviço"
	},
	{
		id: "perguntas-frequentes",
		label: "Perguntas frequentes sobre preços"
	}
];
var SITE = "https://www.mestredosservicos.com.br";
var FAQ = [
	{
		q: "A estimativa em 3 perguntas já é o valor final?",
		a: "Não. É uma faixa de referência com base na modalidade e no escopo informados. O valor final é confirmado após a triagem com fotos ou vídeo e depende do diagnóstico, sempre com aprovação prévia antes de qualquer execução."
	},
	{
		q: "Como funciona o valor a partir de R$ 99,99?",
		a: "Esse é o valor de referência da janela de Serviço Rápido, de até 30 minutos, com diagnóstico inicial incluso. Serviços que exigem mais tempo entram na modalidade estendida, com orçamento por escrito antes de começar."
	},
	{
		q: "Peças e materiais estão inclusos?",
		a: "Não. Peças, materiais e eventuais taxas de deslocamento são cotados à parte e informados antes da aprovação, conforme o Código de Defesa do Consumidor."
	},
	{
		q: "Em quanto tempo consigo o atendimento?",
		a: "A janela é definida na triagem, conforme a agenda do dia, o bairro e a disponibilidade de peças. Casos urgentes são avaliados por prioridade — não trabalhamos com promessa de horário antes da confirmação."
	},
	{
		q: "Vocês atendem meu bairro?",
		a: "Atendemos Curitiba e região metropolitana. A lista de bairros e cidades confirmadas está na página de áreas atendidas."
	},
	{
		q: "Como é a garantia?",
		a: "O serviço executado tem garantia de mão de obra; peças seguem a garantia do fabricante. As condições completas estão na página de garantias."
	}
];
var RELATED_LINKS = [
	{
		to: "/tabela-de-precos",
		anchor: "Tabela de preços completa por serviço",
		hint: "Referências item a item, atualizadas pelo painel."
	},
	{
		to: "/como-funciona",
		anchor: "Como funciona o atendimento passo a passo",
		hint: "Do WhatsApp à triagem, diagnóstico e execução."
	},
	{
		to: "/modelos-whatsapp",
		anchor: "Mensagens prontas para pedir orçamento",
		hint: "Copie o modelo do seu serviço e agilize a triagem."
	},
	{
		to: "/areas-atendidas",
		anchor: "Bairros e cidades atendidas",
		hint: "Confirme a cobertura antes de agendar."
	}
];
var JSON_LD = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE}/`
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Preços",
			item: `${SITE}/precos`
		}]
	}, {
		"@type": "FAQPage",
		mainEntity: FAQ.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	}]
};
var tiers = [
	{
		name: "Serviço Rápido",
		price: "R$ 99,99",
		window: "até 30 minutos",
		desc: "Ideal para pequenos reparos, ajustes e instalações simples já com diagnóstico inicial incluso.",
		features: [
			"Diagnóstico inicial incluso",
			"Profissional qualificado",
			"Ferramentas básicas inclusas",
			"Garantia no serviço executado"
		]
	},
	{
		name: "Serviço Estendido",
		price: "Sob orçamento",
		window: "acima de 30 minutos",
		desc: "Para serviços mais demorados, projetos ou reparos técnicos. Orçamento transparente antes de iniciar.",
		features: [
			"Orçamento detalhado por escrito",
			"Aprovação prévia obrigatória",
			"Materiais cotados separadamente",
			"Garantia conforme escopo"
		],
		highlight: true
	},
	{
		name: "Assistência Premium",
		price: "Sob diagnóstico",
		window: "Apple, GPU e placas",
		desc: "Reparos avançados em eletrônicos como MacBook, iPhone, GPU e placas-mãe com técnicos especializados.",
		features: [
			"Diagnóstico técnico avançado",
			"Microsoldagem quando necessário",
			"Peças com procedência",
			"Garantia em peça e mão de obra"
		]
	}
];
var Precos = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Tabela de Preços a partir de R$ 99,99 | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Tabela de preços de serviços em Curitiba e região: a partir de R$ 99,99 para janelas de até 30 minutos. Orçamento transparente pelo WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/precos"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Tabela de Preços | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Serviços a partir de R$ 99,99 com até 30 minutos. Orçamento sem compromisso pelo WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/precos"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(JSON_LD)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "container py-10 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
								className: "mb-4",
								items: [{
									name: "Início",
									href: "/"
								}, { name: "Preços" }]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full text-sm font-semibold text-primary mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " Atendimento rápido em Curitiba e região"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold mb-4",
										children: ["Tabela de preços a partir de ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: "R$ 99,99"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-lg",
										children: "Janelas de até 30 minutos para pequenos reparos. Para serviços maiores, orçamento sob medida com aprovação prévia. Tudo em conformidade com o CDC."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-6 flex justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "hero",
											size: "xl",
											label: "Descrever meu atendimento",
											defaultService: "orcamento-precos",
											equipmentType: "geral"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto mt-8 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickPriceEstimator, {})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "modalidades",
								className: "sr-only scroll-mt-24",
								children: "Modalidades e valores"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4 mt-10",
								children: tiers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
									className: t.highlight ? "border-primary shadow-lg ring-1 ring-primary/30" : "",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
										className: "p-6 flex flex-col h-full",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-xl font-bold mb-1",
												children: t.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-3",
												children: t.window
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-3xl font-bold text-primary mb-3",
												children: t.price
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground mb-4",
												children: t.desc
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "space-y-2 mb-6",
												children: t.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2 text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
												}, f))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-auto",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
													defaultService: "orcamento-precos",
													equipmentType: "geral",
													placement: "mid",
													variant: t.highlight ? "whatsapp" : "outline",
													label: "Pedir orçamento",
													className: "w-full gap-2",
													fullWidth: true
												})
											})
										]
									})
								}, t.name))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "condicoes",
								className: "scroll-mt-24 mt-10 max-w-3xl mx-auto bg-muted/40 rounded-lg p-5 text-sm text-muted-foreground space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-foreground",
										children: "Condições e políticas"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Todos os atendimentos seguem o",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/termos-orcamento-pre-aprovado",
												className: "underline",
												children: "orçamento pré-aprovado"
											}),
											" ",
											"e o Código de Defesa do Consumidor."
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "* Taxa de deslocamento pode variar conforme a região. Materiais e peças não estão inclusos no valor mínimo. Coleta e entrega para TV, som e placas pode ser cotada separadamente." })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						id: "tabela-servicos",
						className: "scroll-mt-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceSection, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "perguntas-frequentes",
						className: "scroll-mt-24 container py-10 md:py-14",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-3xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-5",
								children: "Perguntas frequentes sobre preços e prazos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "space-y-4",
								children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-border/60 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "font-semibold",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-sm text-muted-foreground mt-1",
										children: f.a
									})]
								}, f.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextualServiceLinks, {
						title: "Continue pelo seu cenário",
						links: RELATED_LINKS
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InternalLinkHub, {
						title: "Páginas úteis antes de decidir",
						exclude: [
							"/precos",
							"/tabela-de-precos",
							"/areas-atendidas"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HubFAQSection, {
						faqs: HUB_FAQS.precos,
						subtitle: "Como funciona a tabela de preços e o que altera o valor final."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/precos" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { Precos as default };
