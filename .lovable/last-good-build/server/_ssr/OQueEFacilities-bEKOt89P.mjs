import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Bt as Layers, ar as Building2, r as Wrench, sr as Briefcase } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as B2BCnpjQuickForm } from "./B2BCnpjQuickForm-Bfw4cd6W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OQueEFacilities-bEKOt89P.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/o-que-e-facilities";
var FAQS = [
	{
		q: "O que significa facilities?",
		a: "Facilities (ou facility management) é a gestão integrada de manutenção predial e serviços de apoio — elétrica, hidráulica, ar-condicionado, CFTV, pintura, limpeza, montagens e laudos — concentrada em um único fornecedor com SLA e indicadores."
	},
	{
		q: "Qual a diferença entre hard e soft services?",
		a: "Hard services são intervenções técnicas em sistemas físicos do imóvel (elétrica, hidráulica, AC, CFTV). Soft services são serviços de apoio (limpeza técnica, jardinagem, recepção, montagens). Uma boa empresa de facilities entrega os dois sob o mesmo contrato."
	},
	{
		q: "Facility management vale a pena para condomínios pequenos?",
		a: "Sim. Mesmo condomínios com 20 a 40 unidades reduzem custo administrativo e tempo do síndico ao consolidar fornecedores em um único contrato mensal flexível."
	},
	{
		q: "Posso contratar facilities sem fidelidade?",
		a: "Sim. Trabalhamos com contratos mensais com renovação automática (sem multa) e também com atendimentos avulsos a partir de R$ 99,99 (até 30 min)."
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
			name: "O que é Facilities",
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
var OQueEFacilities = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "O que é Facilities (Facility Management)? Guia 2026 | Mestre dos Serviços",
	description: "Entenda o que é facilities (facility management), diferença entre hard e soft services, vantagens para condomínios, imobiliárias e empresas em Curitiba e RMC, e como contratar.",
	keywords: "o que é facilities, facility management, hard services, soft services, manutenção predial curitiba",
	schemas: [BREADCRUMB, FAQ_SCHEMA],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 mx-auto mb-4 rounded-2xl bg-secondary/20 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "h-7 w-7 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "O que é Facilities? Guia completo para 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg",
						children: [
							"Facility Management é a gestão integrada de ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "manutenção predial" }),
							" e",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " serviços de apoio" }),
							" em um único fornecedor — com SLA, indicadores mensais e garantia escrita."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-3xl prose prose-slate dark:prose-invert",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Definição" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Facilities" }),
						" (ou ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "facility management" }),
						", FM) é a disciplina que cuida de tudo o que mantém um imóvel funcionando — sistemas elétricos, hidráulicos, ar-condicionado, CFTV, alarmes, pintura, drywall, limpeza técnica, montagens e laudos legais — sob um único contrato. Em Curitiba e RMC, atendemos condomínios, imobiliárias, escritórios, clínicas e residências alto padrão."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Hard services x Soft services" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hard services" }), ": elétrica predial, hidráulica, ar-condicionado/PMOC, CFTV, drywall, pintura técnica."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Soft services" }), ": limpeza técnica pós-obra, montagens internas, jardinagem leve, gestão de prestadores."] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Quando contratar uma empresa de facilities" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Síndicos cansados de tocar 6 fornecedores diferentes." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Imobiliárias que precisam de vistoria + reparo + chave em mãos em até 3 dias úteis." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Empresas e clínicas que querem PMOC, plantão e relatório mensal de chamados." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Residências alto padrão que querem técnico fixo, sigilo e garantia estendida." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Como funciona o contrato" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"O modelo mais comum é o ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "contrato mensal flexível" }),
						": pacote de horas + plantão + manutenção preventiva, com renovação automática mensal e sem fidelidade. Para demandas pontuais, atendemos avulso a partir de R$ 99,99 (até 30 min) + execução sob orçamento pré-aprovado."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Garantias e conformidade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Trabalhamos conforme CDC e NBR 5410 (elétrica), NBR 5626 (hidráulica) e NBR 15575 (desempenho/impermeabilização). Garantias publicadas de 1 a 30 anos por categoria — consulte a ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/garantias",
							children: "tabela de garantias"
						}),
						"."
					] })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
					children: "Próximos passos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-3 gap-4",
					children: [
						{
							Icon: Building2,
							t: "Condomínios",
							to: "/facilities/condominios",
							d: "PMOC, plantão 24h, laudos NR-10/SPDA."
						},
						{
							Icon: Wrench,
							t: "Manutenção predial em Curitiba",
							to: "/facilities/manutencao-predial-curitiba",
							d: "Corretiva, preventiva e preditiva."
						},
						{
							Icon: Layers,
							t: "Zeladoria predial",
							to: "/facilities/zeladoria-predial-curitiba",
							d: "Áreas comuns, pequenos reparos e rotina."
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, { segment: "condominio" })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BCnpjQuickForm, {
					segment: "condominio",
					surface: "o_que_e_facilities"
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
						children: "Quer uma proposta personalizada?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "Fale com um especialista B2B agora e descubra o pacote ideal para o seu ativo."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							size: "xl",
							noticeClassName: "text-secondary-foreground/80"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/facilities/abrir-chamado",
							className: "text-sm text-secondary-foreground/90 underline",
							children: "Ou abra um chamado estruturado →"
						})]
					})
				]
			})
		})
	]
});
//#endregion
export { OQueEFacilities as default };
