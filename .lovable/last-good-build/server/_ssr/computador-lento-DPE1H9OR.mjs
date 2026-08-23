import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { on as Gauge } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
import { n as QuickChecklistDownload, t as ProblemSignals } from "./ProblemSignals-GKzGP8nw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/computador-lento-C4thyqr8.js
var import_jsx_runtime = require_jsx_runtime();
var SIGNALS = [
	"Demora para iniciar o sistema",
	"Programas travando ao abrir",
	"Congelamentos durante o uso",
	"Uso de disco constantemente alto",
	"Aquecimento e ventoinha acelerada",
	"Mensagens ou erros recorrentes",
	"Falta de espaço em disco"
];
var TOC = [
	{
		id: "sinais",
		label: "Sinais"
	},
	{
		id: "causas-software",
		label: "Causas de software"
	},
	{
		id: "causas-hardware",
		label: "Causas de hardware"
	},
	{
		id: "disco-memoria",
		label: "HD, SSD e memória"
	},
	{
		id: "aquecimento",
		label: "Aquecimento"
	},
	{
		id: "virus",
		label: "Vírus e programas indesejados"
	},
	{
		id: "diagnostico",
		label: "Diagnóstico"
	},
	{
		id: "faq",
		label: "Perguntas frequentes"
	}
];
var FAQ = [
	{
		q: "Computador lento é sempre falta de memória RAM?",
		a: "Não. Lentidão pode vir de disco mecânico saturado, excesso de programas em segundo plano, aquecimento, sistema desatualizado ou infecção. A causa só é confirmada após diagnóstico técnico."
	},
	{
		q: "Trocar o HD por SSD resolve a lentidão?",
		a: "Em boa parte dos casos de demora para iniciar e abrir programas, a troca por SSD melhora a resposta do sistema. Ainda assim, avaliamos o equipamento antes de indicar a substituição."
	},
	{
		q: "Posso continuar usando o computador lento?",
		a: "Se houver desligamentos repentinos, ruídos no disco, cheiro de queimado ou aquecimento excessivo, pare de usar e procure avaliação técnica para evitar perda de dados."
	},
	{
		q: "Como é feito o atendimento?",
		a: "O atendimento começa pelo WhatsApp com o envio obrigatório de fotos e vídeos do equipamento e do sintoma. Depois do diagnóstico, o valor é informado antes de qualquer execução."
	}
];
var ComputadorLento = () => {
	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Problemas"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: "Computador lento",
				item: "https://www.mestredosservicos.com.br/problemas/computador-lento"
			}
		]
	};
	const webPageSchema = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: "Computador lento: sinais, causas possíveis e quando pedir suporte",
		url: "https://www.mestredosservicos.com.br/problemas/computador-lento",
		inLanguage: "pt-BR",
		description: "Entenda os sinais de um computador lento, causas possíveis de software e hardware e quando acionar suporte técnico em Curitiba."
	};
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Computador lento: sinais e causas possíveis | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Computador lento ou travando? Veja os sinais, causas possíveis de software e hardware e quando pedir suporte técnico em Curitiba e região."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/problemas/computador-lento"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(webPageSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border bg-muted/30 py-6 md:py-10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "Trilha de navegação",
								className: "mb-4 text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "flex flex-wrap items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											className: "hover:underline",
											children: "Início"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": true,
											children: "›"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Problemas" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-hidden": true,
											children: "›"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											"aria-current": "page",
											className: "text-foreground font-medium",
											children: "Computador lento"
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "inline-flex items-center gap-2 rounded-full border border-dashed border-secondary/50 bg-secondary/10 px-3 py-1 text-xs font-semibold text-foreground mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
									className: "h-3.5 w-3.5 text-secondary",
									"aria-hidden": true
								}), "Sintoma"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl md:text-4xl font-bold text-foreground mb-3",
								children: "Computador lento ou travando"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-5 max-w-[68ch]",
								children: "Lentidão costuma ter mais de uma causa ao mesmo tempo — software, disco, memória ou aquecimento. Abaixo estão os sinais mais comuns e o que costuma estar por trás deles."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "hero",
								size: "xl",
								label: "Descrever o problema",
								defaultService: "Computador lento",
								defaultCity: "Curitiba",
								equipmentType: "Computador"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProblemSignals, {
								signals: SIGNALS,
								className: "mt-6"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl space-y-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "sinais",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Sinais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 max-w-[68ch]",
									children: "Quanto mais sinais aparecem juntos, maior a chance de haver uma causa física envolvida — e não apenas excesso de programas. Registre quando a lentidão aparece: ao ligar, ao abrir arquivos grandes ou depois de algum tempo de uso."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "causas-software",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Causas de software"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Muitos programas iniciando junto com o sistema." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sistema operacional desatualizado ou com atualização interrompida." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Disco sem espaço livre suficiente para arquivos temporários." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Vários antivírus ou utilitários concorrendo entre si." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Perfil de usuário corrompido após desligamentos forçados." })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "causas-hardware",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Causas de hardware"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "list-disc pl-5 space-y-1 text-foreground/85 max-w-[68ch]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Disco mecânico com setores em degradação." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Memória insuficiente para o uso atual do equipamento." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Sistema de refrigeração obstruído provocando redução de desempenho." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Fonte ou bateria com entrega de energia instável." })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "disco-memoria",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "HD, SSD e memória"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-foreground/85 max-w-[68ch] mb-3",
										children: "Discos mecânicos antigos e memória no limite são as combinações mais frequentes em máquinas lentas. A avaliação verifica saúde do disco e uso real de memória antes de indicar qualquer substituição."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "autorizar",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Peças e upgrades só entram no atendimento depois do diagnóstico e da sua autorização, com o valor informado antes da execução." })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "aquecimento",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Aquecimento"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/85 max-w-[68ch]",
									children: "Poeira acumulada e pasta térmica ressecada fazem o equipamento reduzir desempenho para se proteger. Nesses casos a lentidão aumenta conforme o tempo de uso e melhora após o desligamento."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "virus",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Vírus e programas indesejados"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-foreground/85 max-w-[68ch] mb-3",
										children: "Extensões de navegador, mineradores e programas instalados junto com downloads consomem processamento em segundo plano."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											"Relacionado:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/limpeza-virus",
												className: "underline text-secondary",
												children: "limpeza de vírus"
											}),
											" ",
											"e",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/suporte-tecnico",
												className: "underline text-secondary",
												children: "suporte técnico"
											}),
											"."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "diagnostico",
								className: "scroll-mt-24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-2",
										children: "Diagnóstico"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "verificamos",
										className: "mb-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "list-disc pl-5 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Saúde do disco e espaço livre." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Uso de memória e programas em segundo plano." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Temperatura e estado da refrigeração." }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Integridade do sistema operacional." })
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "limites",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Falhas em placa-mãe, disco em degradação avançada ou perda de dados dependem de avaliação em bancada e podem exigir peças específicas." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											placement: "mid",
											label: "Descrever o problema",
											defaultService: "Computador lento",
											defaultCity: "Curitiba",
											equipmentType: "Computador"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickChecklistDownload, {
								slug: "computador-lento",
								surface: "artigo_computador_lento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								id: "faq",
								className: "scroll-mt-24",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-3",
									children: "Perguntas frequentes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "space-y-4",
									children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border bg-card p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "font-semibold text-foreground mb-1",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-sm text-foreground/85 leading-relaxed",
											children: f.a
										})]
									}, f.q))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl md:text-2xl font-bold mb-2",
									children: "Serviço relacionado"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/85 max-w-[68ch] mb-4",
									children: [
										"Para computadores e notebooks lentos em Curitiba e região, o atendimento é feito pela",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/manutencao-notebook",
											className: "underline text-secondary",
											children: "manutenção de notebook"
										}),
										" ",
										"ou pelo",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/suporte-tecnico",
											className: "underline text-secondary",
											children: "suporte técnico"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									label: "Descrever o problema",
									defaultService: "Computador lento",
									defaultCity: "Curitiba",
									equipmentType: "Computador"
								})
							] })
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = ComputadorLento;
//#endregion
export { SplitComponent as component };
