import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { P as ShieldCheck, Yn as Check, mn as FileText, n as X, r as Wrench, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as GarantiaBadge } from "./GarantiaBadge-C9dWpk2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Garantias-BwQOnsrU.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/garantias`;
var TIERS = [
	{
		anos: 1,
		titulo: "Garantia padrão (CDC + estendida)",
		descricao: "Pequenos reparos, instalações simples e visitas técnicas. Supera o mínimo legal de 90 dias do Código de Defesa do Consumidor.",
		exemplos: [
			"Reparos elétricos pontuais (tomadas, disjuntores, interruptores)",
			"Conserto de vazamentos simples e troca de torneiras",
			"Montagem de móveis e fixações em geral",
			"Pequenos serviços de marido de aluguel"
		],
		cobertos: [
			"Mão de obra do reparo realizado",
			"Peças trocadas com nota fiscal e marca declarada",
			"Retorno técnico gratuito dentro do escopo executado"
		],
		naoCobertos: [
			"Mau uso, vandalismo ou intervenção de terceiros",
			"Itens não declarados na ordem de serviço",
			"Problemas em pontos da instalação não tocados pela equipe"
		],
		manutencaoPreventiva: null
	},
	{
		anos: 3,
		titulo: "Garantia técnica",
		descricao: "Serviços técnicos com diagnóstico, peças homologadas com nota fiscal e relatório fotográfico.",
		exemplos: [
			"Conserto de eletrodomésticos (geladeira, máquina de lavar, micro-ondas)",
			"Reparo de placas eletrônicas e equipamentos",
			"Pintura profissional com tintas premium",
			"Instalação de ar-condicionado split com vácuo"
		],
		cobertos: [
			"Componentes substituídos pela equipe (compressor, placa, motor, etc.)",
			"Mão de obra de retorno em caso de falha do reparo",
			"Acompanhamento via WhatsApp B2B com protocolo"
		],
		naoCobertos: [
			"Falha em componente não trocado pela equipe",
			"Sobretensão da rede elétrica (sem DPS/estabilizador)",
			"Mau uso ou intervenção de outro técnico no equipamento"
		],
		manutencaoPreventiva: "Recomendada: revisão anual do equipamento (limpeza, calibração e teste)."
	},
	{
		anos: 5,
		titulo: "Garantia de instalação nova (NBR 5410 / NBR 5626)",
		descricao: "Instalações elétricas e hidráulicas novas, executadas conforme normas técnicas brasileiras, com ART quando aplicável.",
		exemplos: [
			"Quadro de distribuição novo com DR e DPS",
			"Rede hidráulica nova em PEX ou PPR",
			"Sistema CFTV com cabeamento estruturado",
			"Instalação de gerador e nobreak comercial"
		],
		cobertos: [
			"Cabos, conexões, soldas e fixações executados pela equipe",
			"Substituição de quadros, DR e DPS instalados",
			"Refazimento de trecho hidráulico com vazamento confirmado"
		],
		naoCobertos: [
			"Equipamentos do cliente (eletrodomésticos, máquinas)",
			"Surtos elétricos atmosféricos sem proteção contratada",
			"Reformas posteriores que alterem o circuito instalado"
		],
		manutencaoPreventiva: "Obrigatória: inspeção anual com termografia (elétrica) ou teste de pressão (hidráulica). Sem o contrato preventivo a garantia cai para 1 ano padrão."
	},
	{
		anos: 10,
		titulo: "Garantia de revestimentos e instalações comerciais",
		descricao: "Revestimentos cerâmicos profissionais, contrapisos, climatização comercial e sistemas de combate a incêndio executados conforme normas técnicas e mantidos por contrato preventivo.",
		exemplos: [
			"Revestimento cerâmico/porcelanato em áreas molhadas",
			"Climatização comercial (chiller, fancoil) com PMOC ativo",
			"Sistema de combate a incêndio com manutenção mensal",
			"Pisos elevados, forros minerais e divisórias acústicas"
		],
		cobertos: [
			"Descolamento ou trinca em revestimento causada por execução",
			"Falhas estruturais do sistema de climatização instalado",
			"Reparo de drywall acústico instalado pela equipe"
		],
		naoCobertos: [
			"Movimentação estrutural fora do projeto original",
			"Falta de PMOC (climatização) ou inspeção mensal (combate a incêndio)",
			"Produtos químicos abrasivos não previstos em manual"
		],
		manutencaoPreventiva: "Obrigatória: contrato preventivo conforme escopo (PMOC, inspeção do sistema, limpeza técnica). A interrupção do contrato encerra a garantia estendida de 10 anos — a garantia legal CDC de 90 dias permanece."
	},
	{
		anos: 15,
		titulo: "Garantia de impermeabilização (NBR 15575)",
		descricao: "Sistemas de impermeabilização e revestimentos especiais executados conforme a Norma de Desempenho da ABNT (NBR 15575). Inclui laudo técnico.",
		exemplos: [
			"Impermeabilização de lajes e terraços",
			"Tratamento de infiltração em paredes externas",
			"Reforma estrutural não-portante (drywall, forros, divisórias)",
			"Revestimentos cerâmicos e porcelanatos profissionais"
		],
		cobertos: [
			"Membrana impermeabilizante e regularização aplicadas",
			"Refazimento integral em caso de infiltração no escopo executado",
			"Laudo técnico para acionamento (CREA-PR/CFT)"
		],
		naoCobertos: [
			"Áreas adjacentes não tratadas pela equipe",
			"Furos posteriores na membrana (instalação de antenas, decks, jardins)",
			"Falta de inspeção fotográfica anual prevista no contrato"
		],
		manutencaoPreventiva: "Obrigatória: inspeção fotográfica + limpeza de ralos e juntas anual. Sem o preventivo a garantia estendida cai para 5 anos."
	},
	{
		anos: 30,
		titulo: "Garantia estrutural via parceiros de engenharia",
		descricao: "Para obras estruturais e de fundação atendemos via parceiros engenheiros responsáveis (CREA-PR) com ART e cobertura de 30 anos prevista pela NBR 15575 para sistema estrutural.",
		exemplos: [
			"Reforço estrutural com laudo de engenheiro",
			"Recuperação de pilares e vigas",
			"Fundações novas e contenção",
			"Projetos estruturais com ART"
		],
		cobertos: [
			"Elementos estruturais executados (pilares, vigas, lajes, fundação)",
			"ART do engenheiro responsável e memorial de cálculo",
			"Acompanhamento de patologias com laudo do engenheiro parceiro"
		],
		naoCobertos: [
			"Sobrecargas fora do projeto original (piscinas, pisos pesados)",
			"Modificações estruturais por terceiros sem novo projeto",
			"Eventos extraordinários (sismos, enchentes catastróficas)"
		],
		manutencaoPreventiva: "Obrigatória: inspeção estrutural a cada 24 meses, com laudo do engenheiro responsável. Sem o preventivo a garantia estendida cai para 5 anos."
	}
];
var FAQS = [
	{
		q: "Vocês emitem nota fiscal e termo de garantia por escrito?",
		a: "Sim. Toda execução é acompanhada de nota fiscal de serviço e de um termo escrito descrevendo escopo, peças (com marca), prazo e cobertura da garantia, conforme exige o Código de Defesa do Consumidor."
	},
	{
		q: "Como a garantia de 15 anos para impermeabilização funciona?",
		a: "Seguimos os prazos previstos na NBR 15575 (Norma de Desempenho). A garantia exige uso normal, manutenção preventiva mínima recomendada em laudo e nenhuma intervenção de terceiros sobre a área impermeabilizada — tudo registrado no termo entregue no fim do serviço."
	},
	{
		q: "A garantia cobre mau uso, vandalismo ou intervenção de outro profissional?",
		a: "Não. Mau uso, modificações por terceiros, intempéries fora do comum e vandalismo não são cobertos — em linha com a prática do mercado e a NBR 15575. Avaliamos cada caso com laudo técnico antes de qualquer acionamento."
	},
	{
		q: "Para condomínios e imobiliárias a garantia muda?",
		a: "Para contratos recorrentes B2B emitimos termo de garantia mensal por chamado executado, com SLA de retorno acordado em contrato. Atendimentos pontuais seguem a mesma matriz desta página."
	},
	{
		q: "O que acontece se eu cancelar o contrato de manutenção preventiva?",
		a: "A garantia estendida (5, 10, 15 ou 30 anos) cai para a garantia padrão proporcional ao escopo (1 a 5 anos) e a garantia legal de 90 dias do CDC continua válida. Isso fica registrado no termo entregue após o serviço."
	},
	{
		q: "Como aciono a garantia?",
		a: "Pelo WhatsApp B2B ou abrindo um chamado em /facilities/abrir-chamado citando o número de protocolo do serviço original. Em até 24h úteis (B2C) ou conforme SLA contratado (B2B) enviamos técnico ou laudo."
	}
];
var SCHEMAS = [{
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [{
		"@type": "ListItem",
		position: 1,
		name: "Início",
		item: SITE
	}, {
		"@type": "ListItem",
		position: 2,
		name: "Garantias",
		item: URL
	}]
}, {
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
}];
var Garantias = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Garantias de 1, 3, 5, 10, 15 e 30 anos | Mestre dos Serviços Curitiba" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Garantias por categoria: 1 ano (reparos), 3 anos (técnica), 5 anos (instalação nova NBR 5410), 10 anos (revestimentos e climatização comercial), 15 anos (impermeabilização NBR 15575) e 30 anos (estrutural com ART). Tudo por escrito, com manutenção preventiva."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "keywords",
		content: "garantia de serviço, garantia eletricista curitiba, garantia obra, NBR 15575, garantia impermeabilização"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: URL
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:title",
		content: "Garantias de 1, 5, 15 e 30 anos | Mestre dos Serviços"
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:description",
		content: "Garantias por categoria de serviço, com nota fiscal e termo escrito. Conforme CDC e NBR 15575."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		property: "og:url",
		content: URL
	}),
	SCHEMAS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		children: JSON.stringify(s)
	}, i))
] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "min-h-screen flex flex-col",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-hero py-16 md:py-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-16 h-16 mx-auto mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-8 w-8 text-secondary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
								children: "Garantias de 1, 5, 15 e até 30 anos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-primary-foreground/80 text-lg",
								children: [
									"Transparência por categoria de serviço. Tudo entregue com nota fiscal e termo escrito, conforme o",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " Código de Defesa do Consumidor" }),
									" e a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "NBR 15575" }),
									"."
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: TIERS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: t.anos,
								cobertura: t.titulo
							}, t.anos))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground/85 max-w-3xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Importante:" }),
								" as garantias estendidas (5, 15 e 30 anos) são válidas",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " somente com contrato de manutenção preventiva" }),
								" ativo no escopo correspondente (inspeção fotográfica, limpeza, termografia e/ou laudo estrutural anual). Detalhes em",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/garantia-15-anos",
									className: "underline text-primary",
									children: "15 anos (impermeabilização)"
								}),
								" ",
								"e ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/garantia-30-anos",
									className: "underline text-primary",
									children: "30 anos (estrutural)"
								}),
								"."
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl space-y-8",
						children: TIERS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-xl bg-card border border-border/60 p-6 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-display font-bold",
											children: [t.anos, "a"]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold text-foreground",
										children: t.titulo
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-foreground/70 mt-1",
										children: t.descricao
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-foreground/70 mt-3 mb-1 uppercase tracking-wide",
									children: "Aplicações típicas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid sm:grid-cols-2 gap-2",
									children: t.exemplos.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2 text-sm text-foreground/85",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e })]
									}, e))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-3 mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-secondary/40 bg-secondary/5 p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-bold text-secondary mb-1 inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " O que está coberto"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1 text-xs text-foreground/85",
											children: t.cobertos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, c))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-destructive/30 bg-destructive/5 p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs font-bold text-destructive mb-1 inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), " O que NÃO está coberto"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1 text-xs text-foreground/85",
											children: t.naoCobertos.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", c] }, c))
										})]
									})]
								}),
								t.manutencaoPreventiva && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs text-foreground/85 flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-4 w-4 text-primary flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-primary",
											children: "Manutenção preventiva:"
										}),
										" ",
										t.manutencaoPreventiva
									] })]
								})
							]
						}, t.anos))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-primary/30 bg-primary/5 p-6 md:p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6 text-primary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl md:text-2xl font-bold text-primary",
										children: "Cláusula essencial: manutenção preventiva obrigatória"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-foreground/80 mt-1",
										children: [
											"Por integridade técnica e em linha com a NBR 15575 e a NBR 5410, garantias estendidas só permanecem válidas com ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "contrato de manutenção preventiva ativo" }),
											" no escopo correspondente. Sem o contrato:"
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "grid sm:grid-cols-2 gap-2 text-sm text-foreground/85 mt-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5" }), " Garantia estendida cai para o tier padrão (1 a 5 anos)"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5" }),
												" Garantia legal CDC (90 dias) ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "permanece" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5" }), " Termo escrito entregue ao cliente/síndico"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5" }), " Possibilidade de reativar mediante nova vistoria"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap gap-2 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/facilities/garantia-15-anos",
											className: "inline-flex items-center gap-1 underline text-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), " Detalhes 15 anos"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/facilities/garantia-30-anos",
											className: "inline-flex items-center gap-1 underline text-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), " Detalhes 30 anos"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/facilities/checklist-pmoc",
											className: "inline-flex items-center gap-1 underline text-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), " Checklist PMOC"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/cases-b2b",
											className: "inline-flex items-center gap-1 underline text-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), " Cases B2B reais"]
										})
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
							children: "Perguntas frequentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group rounded-xl border border-border/50 bg-card p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer font-semibold text-foreground",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-foreground/80 leading-relaxed",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center max-w-3xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Solicite seu orçamento com garantia escrita"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-secondary-foreground/85 mb-5",
								children: [
									"A partir de ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
									" (até 30 min). Visita técnica: R$ 99,99 mínimo + valor do serviço.",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/termos-orcamento-pre-aprovado",
										className: "underline",
										children: "Veja os termos"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									placement: "final",
									variant: "default",
									size: "xl",
									noticeClassName: "text-secondary-foreground/80"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
									segment: "garantia",
									label: "WhatsApp B2B (garantia estendida)",
									variant: "outline",
									size: "default",
									noticeClassName: "text-secondary-foreground/80"
								})]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: "/garantias" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	]
})] });
//#endregion
export { Garantias as default };
