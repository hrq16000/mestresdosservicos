import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, Ht as Key, Ln as ClipboardCheck, Qn as Camera, dt as PaintBucket, r as Wrench, sr as Briefcase } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-Df2_3ClM.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-D6kfhB0M.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as GarantiaBadge } from "./GarantiaBadge-C9dWpk2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FacilitiesImobiliarias-hAMLJswg.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/imobiliarias";
var ITENS = [
	{
		Icon: ClipboardCheck,
		t: "Vistoria de entrada/saída",
		d: "Laudo fotográfico georreferenciado com checklist por ambiente."
	},
	{
		Icon: Wrench,
		t: "Reparos pré-locação",
		d: "Pequenos reparos elétricos, hidráulicos e marido de aluguel em pacote."
	},
	{
		Icon: PaintBucket,
		t: "Pintura de retorno",
		d: "Massa nivelada e tinta lavável para devolver o imóvel pronto para nova locação."
	},
	{
		Icon: Camera,
		t: "Manutenção CFTV e portaria",
		d: "Reset de sistema, troca de senha, manutenção de fechadura eletrônica."
	},
	{
		Icon: Key,
		t: "Troca de fechaduras e segredo",
		d: "Por exigência da imobiliária ou do novo locatário, executado no mesmo dia."
	}
];
var FAQS = [
	{
		q: "Qual o prazo para deixar o imóvel pronto para nova locação?",
		a: "Pacote padrão de pequenos reparos + pintura de retoque entregue em até 3 dias úteis para imóveis até 80 m² em Curitiba. Imóveis maiores ou com reformas são orçados em até 24h."
	},
	{
		q: "Vocês entregam laudo fotográfico aceito pela imobiliária?",
		a: "Sim. Laudo em PDF com fotos datadas, descrição por ambiente, checklist de itens e assinatura digital. Compatível com sistemas das principais imobiliárias de Curitiba."
	},
	{
		q: "Atendem chave em mãos?",
		a: "Sim. Retirada e devolução de chave na imobiliária parceira, com protocolo assinado."
	},
	{
		q: "Existe contrato mensal para imobiliária?",
		a: "Sim. Trabalhamos com contrato mensal de SLA preferencial para imobiliárias com fluxo recorrente de chamados, com NFS-e mensal consolidada."
	}
];
var SEG_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Facilities para Imobiliárias",
	serviceType: "Property Maintenance",
	url: `${SITE}${PATH}`,
	provider: { "@id": `${SITE}/#organization` },
	audience: {
		"@type": "BusinessAudience",
		audienceType: "Imobiliárias e administradores de locação"
	}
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
			name: "Imobiliárias",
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
var FacilitiesImobiliarias = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Facilities para Imobiliárias em Curitiba | Vistoria, Reparos e Chave em Mãos",
	description: "Vistoria de entrada/saída com laudo fotográfico, reparos pré-locação, pintura de retorno e troca de fechadura para imobiliárias em Curitiba e RMC. Imóvel pronto para nova locação em até 3 dias úteis.",
	keywords: "vistoria imóvel curitiba, reparos pré-locação, manutenção imobiliária, laudo fotográfico imóvel, pintura locação",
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "h-8 w-8 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Facilities para Imobiliárias em Curitiba"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary-foreground/85 text-lg mb-5",
						children: "Vistoria, reparos e pintura para devolver o imóvel pronto para nova locação em até 3 dias úteis. Laudo aceito por imobiliária e NFS-e consolidada."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: "Facilities Imobiliária",
							placement: "hero",
							variant: "hero",
							size: "lg",
							noticeClassName: "text-primary-foreground/70"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "imobiliaria",
							label: "WhatsApp B2B (imobiliárias)",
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
					children: "Serviços incluídos"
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
						children: "Garantia para o locatário entrante"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 1,
								cobertura: "Reparos executados na entrega"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 3,
								cobertura: "Pintura profissional com nota"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 5,
								cobertura: "Trocas elétricas/hidráulicas novas"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-sm text-foreground/65 mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/garantias",
							className: "underline text-primary",
							children: "Tabela completa de garantias"
						}), "."]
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
					children: "Por que imobiliárias escolhem o Mestre dos Serviços"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						"Laudo digital georreferenciado",
						"Retirada e devolução de chave",
						"Pacote fechado por m²",
						"SLA preferencial para imobiliária",
						"Equipe multidisciplinar em um único fornecedor",
						"NFS-e consolidada mensal",
						"Sem fidelidade obrigatória",
						"Cobertura em Curitiba e RMC"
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
						children: "Fale com nossa equipe B2B agora"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "A partir de R$ 99,99 a visita técnica. Pacotes mensais para imobiliárias."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "imobiliaria",
							size: "xl",
							noticeClassName: "text-secondary-foreground/80"
						})
					})
				]
			})
		})
	]
});
//#endregion
export { FacilitiesImobiliarias as default };
