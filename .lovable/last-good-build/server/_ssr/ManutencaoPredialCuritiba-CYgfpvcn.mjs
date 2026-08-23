import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Bt as Layers, Hn as CircleCheck, P as ShieldCheck, Qn as Camera, Tn as Droplets, a as Wind, dt as PaintBucket, r as Wrench, t as Zap } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-D6kfhB0M.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as B2BCnpjQuickForm } from "./B2BCnpjQuickForm-fTK7beMw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ManutencaoPredialCuritiba-CYgfpvcn.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/manutencao-predial-curitiba";
var ITENS = [
	{
		Icon: Zap,
		t: "Elétrica predial",
		to: "/eletrica",
		d: "Quadros, áreas comuns, iluminação de garagem, NR-10 e SPDA."
	},
	{
		Icon: Droplets,
		t: "Hidráulica predial",
		to: "/hidraulica",
		d: "Bombas, pressurizador, hidrojateamento e caixas d'água."
	},
	{
		Icon: Wind,
		t: "Ar-condicionado e PMOC",
		to: "/ar-condicionado",
		d: "Higienização, gases, PMOC conforme Lei 13.589/2018."
	},
	{
		Icon: Camera,
		t: "CFTV e segurança",
		to: "/cftv",
		d: "Manutenção de câmeras, NVR, alarme e cerca elétrica."
	},
	{
		Icon: PaintBucket,
		t: "Pintura e revestimentos",
		to: "/pintura",
		d: "Fachada, áreas comuns, retoques e impermeabilização."
	},
	{
		Icon: Layers,
		t: "Drywall e gesso",
		to: "/drywall",
		d: "Sancas, divisórias, forros e reparos pós-vazamento."
	}
];
var FAQS = [
	{
		q: "Vocês fazem manutenção predial em Curitiba e RMC?",
		a: "Sim. Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara, com equipe técnica multidisciplinar e plantão 24h sob contrato."
	},
	{
		q: "Diferença entre manutenção corretiva, preventiva e preditiva?",
		a: "Corretiva é reparo após falha; preventiva é cronograma de checagens para evitar falha; preditiva usa medições (termografia, vibração, análise de óleo) para prever falha antes que aconteça. Trabalhamos os três modelos."
	},
	{
		q: "Manutenção preventiva é obrigatória para garantia estendida?",
		a: "Sim. Garantias de 5, 10, 15 e 30 anos só são válidas com contrato de manutenção preventiva ativo, conforme termo entregue ao cliente."
	},
	{
		q: "Quanto custa manutenção predial mensal?",
		a: "Depende do tamanho do ativo e do escopo. Visitas pontuais a partir de R$ 99,99 (até 30 min); contratos mensais sob proposta, com pacote de horas + plantão + relatório mensal."
	},
	{
		q: "Vocês emitem NFS-e?",
		a: "Sim. CNPJ 41.723.708/0001-58, NFS-e mensal consolidada para administradoras, imobiliárias e empresas."
	}
];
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
			name: "Manutenção predial em Curitiba",
			item: `${SITE}${PATH}`
		}
	]
};
var SERVICE_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Manutenção Predial em Curitiba",
	serviceType: "Building Maintenance",
	url: `${SITE}${PATH}`,
	provider: { "@id": `${SITE}/#organization` },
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
	],
	audience: {
		"@type": "BusinessAudience",
		audienceType: "Síndicos, administradoras, imobiliárias e empresas"
	}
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
var ManutencaoPredialCuritiba = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Manutenção Predial em Curitiba | Corretiva, Preventiva e Preditiva",
	description: "Manutenção predial em Curitiba e RMC para condomínios, imobiliárias e empresas. Elétrica, hidráulica, AC, CFTV, pintura e drywall com contrato mensal, NFS-e e garantia escrita.",
	keywords: "manutenção predial curitiba, manutenção predial preventiva, manutenção corretiva curitiba, empresa de manutenção predial",
	schemas: [
		BREADCRUMB,
		SERVICE_SCHEMA,
		FAQ_SCHEMA
	],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-7 w-7 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Manutenção Predial em Curitiba e Região Metropolitana"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg",
						children: [
							"Corretiva, preventiva e preditiva — todos os ofícios em um único fornecedor, com SLA, NFS-e e ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/garantias",
								className: "underline",
								children: "garantia escrita"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							size: "lg",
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
					children: "Ofícios atendidos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: ITENS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: s.to,
						className: "group rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.Icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display font-bold mb-1 group-hover:text-primary",
								children: s.t
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/70",
								children: s.d
							})
						]
					}, s.to))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container max-w-5xl grid lg:grid-cols-3 gap-4",
				children: [
					{
						t: "Manutenção corretiva",
						d: "Atendimento sob demanda para falhas (curto, vazamento, AC parado). Visita técnica a partir de R$ 99,99 + execução sob orçamento pré-aprovado."
					},
					{
						t: "Manutenção preventiva",
						d: "Cronograma mensal/trimestral de checagens, lubrificação, reaperto e troca de itens de desgaste. Reduz custo total e ativa as garantias estendidas."
					},
					{
						t: "Manutenção preditiva",
						d: "Termografia em quadros, análise de vibração em bombas e medição de isolação. Antecipa falhas antes que parem o ativo."
					}
				].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold",
							children: m.t
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-foreground/75",
						children: m.d
					})]
				}, m.t))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl grid lg:grid-cols-2 gap-8 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold mb-3",
						children: "Perguntas frequentes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group rounded-xl border border-border/50 bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "cursor-pointer font-semibold",
								children: f.q
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-foreground/80 leading-relaxed",
								children: f.a
							})]
						}, f.q))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Garantias de 1 a 30 anos — veja a ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/garantias",
								className: "underline text-primary",
								children: "tabela completa"
							}),
							"."
						] })]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BCnpjQuickForm, {
					segment: "condominio",
					surface: "manutencao_predial_curitiba"
				})]
			})
		})
	]
});
//#endregion
export { ManutencaoPredialCuritiba as default };
