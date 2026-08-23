import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, In as ClipboardList, ar as Building2, k as Sparkles, r as Wrench } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as B2BCnpjQuickForm } from "./B2BCnpjQuickForm-Bfw4cd6W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ZeladoriaPredialCuritiba-qGGA4OGd.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/zeladoria-predial-curitiba";
var ROTINAS = [
	"Inspeção diária de áreas comuns (hall, garagem, salão de festas).",
	"Troca de lâmpadas, reaperto de tomadas e ajuste de fechaduras.",
	"Acompanhamento de prestadores externos (jardinagem, dedetização).",
	"Recebimento de materiais e pequenas mudanças internas.",
	"Conferência de bombas, caixas d'água e quadros elétricos.",
	"Relatório semanal/mensal de ocorrências ao síndico."
];
var FAQS = [
	{
		q: "O que é zeladoria predial?",
		a: "Zeladoria é a rotina de cuidados operacionais do prédio: inspeção das áreas comuns, pequenos reparos, troca de lâmpadas, acompanhamento de prestadores e relatório ao síndico. É o braço operacional do facility management."
	},
	{
		q: "Zeladoria substitui manutenção predial?",
		a: "Não. A zeladoria executa a rotina diária e identifica problemas; a manutenção predial entra para reparos técnicos (elétrica, hidráulica, AC). As duas frentes se complementam e podem ser contratadas no mesmo pacote."
	},
	{
		q: "Vocês oferecem zelador residente?",
		a: "Trabalhamos com modelo de zeladoria sob demanda (visitas semanais ou diárias) e zelador parceiro alocado para condomínios maiores. Sob proposta personalizada."
	},
	{
		q: "Qual o valor mensal?",
		a: "Depende do porte do condomínio e frequência. Pacotes a partir de 4 visitas/mês com relatório, ou diário para condomínios alto padrão. Atendimentos avulsos a partir de R$ 99,99 (até 30 min)."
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
			name: "Zeladoria predial em Curitiba",
			item: `${SITE}${PATH}`
		}
	]
};
var SERVICE_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Zeladoria Predial em Curitiba",
	serviceType: "Building Concierge and Caretaking",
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
		audienceType: "Síndicos e administradoras de condomínio"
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
var ZeladoriaPredialCuritiba = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Zeladoria Predial em Curitiba | Rotina, Pequenos Reparos e Relatório",
	description: "Zeladoria predial em Curitiba e RMC: inspeção diária, pequenos reparos, gestão de prestadores e relatório ao síndico. Pacotes flexíveis, NFS-e e SLA.",
	keywords: "zeladoria predial curitiba, zeladoria condomínio, zelador parceiro, gestão predial curitiba",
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-7 w-7 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Zeladoria Predial em Curitiba e RMC"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg",
						children: [
							"Rotina operacional, pequenos reparos e relatório ao síndico — o braço executivo do",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities",
								className: "underline ml-1",
								children: "facility management"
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
				className: "container max-w-4xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
					children: "O que está incluído na rotina"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid sm:grid-cols-2 gap-3",
					children: ROTINAS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2 rounded-xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-foreground/85",
							children: r
						})]
					}, r))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
					children: "Combine com outros serviços"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-3 gap-4",
					children: [
						{
							Icon: Wrench,
							t: "Manutenção predial",
							to: "/facilities/manutencao-predial-curitiba",
							d: "Corretiva, preventiva e preditiva."
						},
						{
							Icon: Building2,
							t: "Facilities para condomínios",
							to: "/facilities/condominios",
							d: "PMOC, plantão 24h e laudos."
						},
						{
							Icon: ClipboardList,
							t: "Abrir chamado B2B",
							to: "/facilities/abrir-chamado",
							d: "Funil com protocolo e SLA estimado."
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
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
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl grid lg:grid-cols-2 gap-8 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold mb-3",
					children: "Perguntas frequentes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BCnpjQuickForm, {
					segment: "condominio",
					surface: "zeladoria_predial_curitiba"
				})]
			})
		})
	]
});
//#endregion
export { ZeladoriaPredialCuritiba as default };
