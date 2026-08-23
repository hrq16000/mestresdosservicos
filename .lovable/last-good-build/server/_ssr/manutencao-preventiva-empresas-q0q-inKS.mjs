import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { $t as HardDrive, In as ClipboardList, Lt as ListChecks, P as ShieldCheck, yn as Fan } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as PageTableOfContents } from "./PageTableOfContents-Cubqnvy7.mjs";
import { t as EnterpriseHero } from "./EnterpriseHero-BhoqsD5R.mjs";
import { t as BusinessTrustStrip } from "./BusinessTrustStrip-Ca6WGO2E.mjs";
import { t as BusinessContinuityPillars } from "./BusinessContinuityPillars-Dofk3Ibn.mjs";
import { t as BusinessInlineCTA } from "./BusinessInlineCTA-qu9zm3Vs.mjs";
import { t as EnterpriseSchemas } from "./EnterpriseSchemas-BLc5_vc6.mjs";
import { t as EditorialCallout } from "./EditorialCallout-wkE0rFtc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/manutencao-preventiva-empresas-BwPo_GR2.js
var import_jsx_runtime = require_jsx_runtime();
var TOC = [
	{
		id: "por-que",
		label: "Por que realizar"
	},
	{
		id: "pilares-preventiva",
		label: "O que é inspecionado"
	},
	{
		id: "fluxo-preventiva",
		label: "Fluxo do atendimento"
	},
	{
		id: "prioridades",
		label: "Matriz de prioridade"
	},
	{
		id: "limites-preventiva",
		label: "O que a preventiva não garante"
	},
	{
		id: "faq-preventiva",
		label: "Perguntas frequentes"
	}
];
var PILARES = [
	{
		icon: ClipboardList,
		title: "Inventário e contexto",
		items: [
			"Equipamentos em uso",
			"Usuários responsáveis",
			"Importância para a operação",
			"Histórico de falhas relatadas"
		],
		to: "/assistencia-tecnica-empresas-curitiba",
		linkLabel: "Ver o hub de assistência técnica para empresas"
	},
	{
		icon: HardDrive,
		title: "Armazenamento e desempenho",
		items: [
			"Espaço disponível",
			"Saúde observável do disco",
			"Memória instalada e em uso",
			"Tempo e itens de inicialização"
		],
		to: "/backup-dados",
		linkLabel: "Ver backup de dados"
	},
	{
		icon: Fan,
		title: "Limpeza e refrigeração",
		items: [
			"Acúmulo de poeira",
			"Ventilação do gabinete",
			"Temperatura observada em uso",
			"Necessidade de intervenção física"
		],
		to: "/servicos/montagem-de-pc",
		linkLabel: "Ver montagem e upgrade de computador"
	},
	{
		icon: ListChecks,
		title: "Riscos e prioridades",
		items: [
			"Recomendações registradas",
			"Criticidade de cada item",
			"Próximos passos sugeridos",
			"Itens não autorizados pela empresa"
		],
		to: "/suporte-tecnico",
		linkLabel: "Ver suporte técnico"
	}
];
var FLUXO = [
	"Levantamento dos equipamentos e do uso de cada um",
	"Inspeção presencial dos itens combinados",
	"Testes compatíveis com o equipamento e com a janela disponível",
	"Identificação dos riscos observados",
	"Definição de prioridades junto com a empresa",
	"Autorização do escopo e do valor antes de qualquer execução",
	"Intervenção apenas quando contratada",
	"Registro das recomendações que ficaram pendentes"
];
var PRIORIDADES = [
	{
		nivel: "Imediata",
		significado: "Risco de falha ou de perda de dados que exige avaliação antes de continuar o uso."
	},
	{
		nivel: "Programada",
		significado: "Correção recomendada dentro de um prazo planejado com a empresa."
	},
	{
		nivel: "Acompanhar",
		significado: "Item funcional hoje, mas que merece nova verificação na próxima visita."
	},
	{
		nivel: "Informativa",
		significado: "Melhoria possível, sem urgência técnica identificada."
	}
];
var FAQ = [
	{
		q: "A manutenção preventiva evita qualquer falha?",
		a: "Não. A inspeção planejada reduz riscos conhecidos e antecipa desgaste observável, mas falhas inesperadas continuam possíveis. Preventiva não substitui backup, práticas de segurança nem renovação de equipamentos."
	},
	{
		q: "As peças estão incluídas na visita?",
		a: "Não. A inspeção identifica o que precisa de troca, e a peça é orçada separadamente. Nada é substituído sem autorização da empresa."
	},
	{
		q: "Qual a diferença entre preventiva e manutenção de computador?",
		a: "A preventiva é uma rotina planejada de inspeção e redução de risco em vários equipamentos. A manutenção de computador é diagnóstico e reparo de um equipamento que já apresenta problema."
	},
	{
		q: "Vocês fazem o backup durante a preventiva?",
		a: "Backup é uma disciplina separada, com escopo e responsabilidades próprias. Na preventiva verificamos se existe uma rotina e registramos o risco quando ela não existe."
	},
	{
		q: "Como funciona o valor?",
		a: "O diagnóstico padrão é R$ 99,99 por até 30 minutos. Serviços com deslocamento e execução seguem o valor mínimo de R$ 300,00, sempre informado antes da execução autorizada."
	},
	{
		q: "Preciso enviar fotos ou vídeos antes?",
		a: "Sim. O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar qualquer atendimento — é o que permite avaliar os equipamentos e o ambiente antes do deslocamento."
	}
];
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/servicos/manutencao-preventiva-empresas";
var ManutencaoPreventivaEmpresas = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Manutenção Preventiva de Computadores para Empresas em Curitiba" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Manutenção preventiva de computadores empresariais em Curitiba: inspeção planejada, inventário, riscos, prioridades e recomendações registradas. WhatsApp."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: `${SITE}${PATH}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Service",
					name: "Manutenção preventiva de computadores para empresas",
					description: "Rotina planejada de inspeção de computadores empresariais em Curitiba: inventário, armazenamento, limpeza, riscos e prioridades registradas.",
					url: `${SITE}${PATH}`,
					provider: {
						"@type": "LocalBusiness",
						name: "Mestre dos Serviços",
						telephone: "+5541997452053"
					},
					areaServed: "Curitiba e Região Metropolitana"
				})
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseSchemas, {
			path: PATH,
			name: "Manutenção preventiva de computadores para empresas em Curitiba",
			description: "Inspeção planejada de computadores empresariais: inventário, armazenamento, limpeza, riscos observados e prioridades acordadas com a empresa.",
			breadcrumbs: [
				{
					name: "Serviços",
					path: "/servicos"
				},
				{
					name: "Assistência técnica para empresas",
					path: "/assistencia-tecnica-empresas-curitiba"
				},
				{ name: "Manutenção preventiva" }
			],
			faq: FAQ
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					id: "main-content",
					className: "flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnterpriseHero, {
							icon: ShieldCheck,
							eyebrow: "Rotina planejada · Empresas em Curitiba",
							title: "Manutenção preventiva de computadores para empresas",
							ctaService: "Manutenção preventiva para empresas",
							ctaLabel: "Descrever os equipamentos da empresa",
							breadcrumbs: [
								{
									label: "Início",
									to: "/"
								},
								{
									label: "Serviços",
									to: "/servicos"
								},
								{
									label: "Empresas",
									to: "/assistencia-tecnica-empresas-curitiba"
								},
								{ label: "Manutenção preventiva" }
							],
							summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Inspeção planejada dos computadores empresariais em Curitiba: levantamos os equipamentos, verificamos o que é observável e registramos os riscos com prioridade acordada." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"A preventiva reduz riscos conhecidos, mas ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "não garante ausência de falhas" }),
								". O envio de fotos e vídeos pelo WhatsApp é obrigatório para iniciar o atendimento."
							] })] }),
							trust: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessTrustStrip, {
								tone: "onDark",
								className: "mt-8 text-left"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl pt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageTableOfContents, { items: TOC })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "por-que",
							className: "scroll-mt-24 py-14 bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-4xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-4",
										children: "Por que realizar a preventiva"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground mb-4",
										children: "Em empresa, a parada de um computador raramente afeta só um usuário. A inspeção planejada existe para antecipar desgaste observável, organizar o que precisa de correção e evitar que uma decisão técnica seja tomada no meio de uma urgência."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [
											"Este serviço não se confunde com",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/servicos/manutencao-de-computador",
												className: "text-primary underline underline-offset-4",
												children: "manutenção de computador"
											}),
											" ",
											"(diagnóstico e reparo de um equipamento com problema) nem com",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/suporte-tecnico",
												className: "text-primary underline underline-offset-4",
												children: "suporte técnico"
											}),
											" ",
											"(atendimento de demandas do dia a dia)."
										]
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "pilares-preventiva",
							className: "scroll-mt-24 py-14 bg-muted/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-4xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-6",
									children: "O que é inspecionado"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessContinuityPillars, { pillars: PILARES })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "fluxo-preventiva",
							className: "scroll-mt-24 py-14 bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-4xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-6",
										children: "Fluxo do atendimento preventivo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
										className: "space-y-3 mb-8",
										children: FLUXO.map((etapa, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-3 rounded-xl border border-border bg-card p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display font-bold text-secondary shrink-0",
												"aria-hidden": true,
												children: String(i + 1).padStart(2, "0")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-foreground",
												children: etapa
											})]
										}, etapa))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "autorizar",
										title: "O que exige autorização separada",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Nem toda recomendação é executada automaticamente. Peças, trocas e serviços adicionais são orçados à parte, e backup é tratado como disciplina separada em",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/backup-dados",
												className: "text-primary underline underline-offset-4",
												children: "backup de dados"
											}),
											"."
										] })
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "prioridades",
							className: "scroll-mt-24 py-14 bg-muted/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-4xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold mb-6",
										children: "Matriz de prioridade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left border-collapse",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
													className: "sr-only",
													children: "Níveis de prioridade usados no registro das recomendações"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "border-b border-border",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														scope: "col",
														className: "py-3 pr-4 text-sm font-semibold",
														children: "Prioridade"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														scope: "col",
														className: "py-3 text-sm font-semibold",
														children: "Significado"
													})]
												}) }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PRIORIDADES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "border-b border-border/60 align-top",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														scope: "row",
														className: "py-3 pr-4 text-sm font-semibold whitespace-nowrap",
														children: p.nivel
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-3 text-sm text-muted-foreground",
														children: p.significado
													})]
												}, p.nivel)) })
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mt-4",
										children: "A prioridade orienta a decisão da empresa e não estabelece prazo automático de atendimento."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessInlineCTA, {
										className: "mt-8",
										title: "Quer mapear os equipamentos antes da próxima parada?",
										description: "Descreva o parque de máquinas e envie fotos ou vídeos pelo WhatsApp — a mídia é obrigatória para iniciar o atendimento.",
										label: "Descrever os equipamentos da empresa",
										service: "Manutenção preventiva para empresas"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "limites-preventiva",
							className: "scroll-mt-24 py-14 bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-4xl space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold",
										children: "O que a preventiva não garante"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialCallout, {
										variant: "limites",
										title: "Limite declarado",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Manutenção preventiva reduz riscos, mas não elimina falhas inesperadas nem substitui backup, segurança e renovação de equipamentos." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-4 md:grid-cols-2",
										children: [
											{
												t: "Inspeção",
												d: "Verificação do que é observável, com registro de recomendações."
											},
											{
												t: "Limpeza",
												d: "Intervenção física combinada, quando o equipamento permite."
											},
											{
												t: "Reparo",
												d: "Correção de um defeito já existente, orçada separadamente."
											},
											{
												t: "Troca de peça",
												d: "Depende de disponibilidade, orçamento e autorização da empresa."
											},
											{
												t: "Backup",
												d: "Disciplina separada, com escopo e responsáveis próprios."
											},
											{
												t: "Suporte recorrente",
												d: "Atendimento de demandas ao longo do tempo, com escopo por escrito."
											}
										].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-border bg-card p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: i.t
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: i.d
											})]
										}, i.t))
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							id: "faq-preventiva",
							className: "scroll-mt-24 py-14 bg-muted/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container max-w-3xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8",
									children: "Perguntas frequentes sobre manutenção preventiva"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-4",
									children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/50 bg-card p-5 shadow-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-2",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: f.a
										})]
									}, f.q))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "py-14 bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "container text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: "Planejar a inspeção dos computadores da empresa"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									size: "xl",
									label: "Descrever os equipamentos da empresa",
									defaultService: "Manutenção preventiva para empresas",
									defaultCity: "Curitiba",
									noticeClassName: "text-secondary-foreground/80"
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
			]
		})
	] });
};
var SplitComponent = ManutencaoPreventivaEmpresas;
//#endregion
export { SplitComponent as component };
