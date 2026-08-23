import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, P as ShieldCheck, Tn as Droplets, a as Wind, ar as Building2, mn as FileText, t as Zap, ur as Bell } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-BIgaEeSE.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as GarantiaBadge } from "./GarantiaBadge-C9dWpk2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FacilitiesCondominios-VkayALsP.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/condominios";
var ITENS = [
	{
		Icon: Wind,
		t: "PMOC de ar-condicionado",
		d: "Plano de Manutenção, Operação e Controle exigido pela Lei 13.589/2018 para ambientes coletivos."
	},
	{
		Icon: Zap,
		t: "Manutenção elétrica predial",
		d: "Quadros, áreas comuns, iluminação de garagem, casa de máquinas, gerador e nobreak."
	},
	{
		Icon: Droplets,
		t: "Hidráulica e bombas",
		d: "Pressurizador, hidrojateamento de coluna, caixa d'água e detecção de vazamento."
	},
	{
		Icon: Bell,
		t: "CFTV, interfone e alarme",
		d: "Manutenção preventiva de câmeras, NVR, portaria remota e cerca elétrica."
	},
	{
		Icon: FileText,
		t: "Laudos técnicos",
		d: "NR-10, SPDA, AVCB e relatórios para administradora e seguradora."
	},
	{
		Icon: ShieldCheck,
		t: "Plantão 24h sob contrato",
		d: "Tempo de resposta acordado em SLA por gravidade da ocorrência."
	}
];
var FAQS = [
	{
		q: "Vocês emitem nota para administradora?",
		a: "Sim. NFS-e em nome do condomínio (CNPJ próprio) com retenções aplicáveis e relatório mensal de chamados."
	},
	{
		q: "Qual o SLA para emergência em condomínio?",
		a: "Em contratos com plantão 24h, atendimento de classe crítica (sem energia, alagamento, elevador parado vinculado a fornecimento elétrico) em até 2 horas em Curitiba e até 4 horas na RMC."
	},
	{
		q: "Vocês fazem PMOC?",
		a: "Sim. Elaboração e execução do PMOC conforme Lei 13.589/2018, com responsável técnico, planilhas mensais e laudo anual."
	},
	{
		q: "Atendem condomínios pequenos (até 20 unidades)?",
		a: "Sim. Trabalhamos com pacotes mensais escaláveis a partir de planos enxutos para condomínios menores."
	}
];
var SEG_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Facilities para Condomínios",
	serviceType: "Facility Management para Condomínios",
	url: `${SITE}${PATH}`,
	provider: { "@id": `${SITE}/#organization` },
	audience: {
		"@type": "BusinessAudience",
		audienceType: "Síndicos e administradoras de condomínio"
	},
	areaServed: [
		{
			"@type": "City",
			name: "Curitiba"
		},
		{
			"@type": "City",
			name: "São José dos Pinhais"
		},
		{
			"@type": "City",
			name: "Pinhais"
		},
		{
			"@type": "City",
			name: "Colombo"
		},
		{
			"@type": "City",
			name: "Araucária"
		},
		{
			"@type": "City",
			name: "Campo Largo"
		}
	]
};
var BREADCRUMB = {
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
			name: "Facilities",
			item: `${SITE}/facilities`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Condomínios",
			item: `${SITE}${PATH}`
		}
	]
};
var FAQ_SCHEMA = {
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
var FacilitiesCondominios = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Facilities para Condomínios em Curitiba | PMOC, Plantão 24h e Manutenção Predial",
	description: "Manutenção predial e gestão de facilities para condomínios em Curitiba e RMC. PMOC, elétrica, hidráulica, CFTV, plantão 24h, laudos NR-10 e SPDA. Contrato mensal flexível, NFS-e e SLA por gravidade.",
	keywords: "facilities condomínio curitiba, manutenção predial condomínio, PMOC curitiba, plantão 24h condomínio, síndico curitiba",
	schemas: [
		SEG_SCHEMA,
		BREADCRUMB,
		FAQ_SCHEMA
	],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-8 w-8 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Facilities para Condomínios em Curitiba e RMC"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary-foreground/85 text-lg mb-5",
						children: "Um único fornecedor para PMOC, elétrica, hidráulica, CFTV, plantão 24h e laudos. Reduz custo administrativo, padroniza qualidade e dá ao síndico relatório mensal de chamados."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: "Facilities Condomínio",
							placement: "hero",
							variant: "hero",
							size: "lg",
							noticeClassName: "text-primary-foreground/70"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							label: "WhatsApp B2B dedicado a síndicos",
							variant: "outline",
							size: "default",
							noticeClassName: "text-primary-foreground/70"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
					children: "O que entra no contrato"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: ITENS.map(({ Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground mb-1",
								children: t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/70",
								children: d
							})
						]
					}, t))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
						children: "Garantias publicadas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 1,
								cobertura: "Reparos rápidos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 5,
								cobertura: "Instalações novas (NBR 5410/5626)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 15,
								cobertura: "Impermeabilização de laje (NBR 15575)"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm text-foreground/65 mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/garantias",
							className: "underline text-primary",
							children: "Veja todas as garantias por categoria."
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-xs text-foreground/65 mt-2 max-w-2xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Atenção:" }),
							" as garantias estendidas (5/15 anos) dependem de",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/checklist-pmoc",
								className: "underline text-primary",
								children: " contrato de manutenção preventiva"
							}),
							" ativo."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
					children: "Diferenciais para o síndico"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						"Relatório mensal de chamados",
						"NFS-e e retenções em ordem",
						"Plantão 24h sob contrato",
						"Sem fidelidade obrigatória",
						"Equipe própria + parceiros homologados",
						"Atendimento humano via WhatsApp",
						"Cobertura em toda RMC",
						"Preço a partir de R$ 99,99 por visita"
					].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 rounded-xl border border-border/60 bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-foreground/85",
							children: b
						})]
					}, b))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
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
						children: "Receba uma proposta para o seu condomínio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "A partir de R$ 99,99 a visita técnica. Contrato mensal sob medida."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
								segment: "condominio",
								size: "xl",
								noticeClassName: "text-secondary-foreground/80"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/checklist-pmoc",
								className: "text-sm text-secondary-foreground/90 underline",
								children: "Baixar checklist PMOC + orçamento rápido →"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/cases",
								className: "text-sm text-secondary-foreground/90 underline",
								children: "Ver cases (antes/depois) em Curitiba e SJP →"
							})
						]
					})
				]
			})
		})
	]
});
//#endregion
export { FacilitiesCondominios as default };
