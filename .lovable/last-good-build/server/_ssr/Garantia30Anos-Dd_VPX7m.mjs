import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { P as ShieldCheck, Qt as HardHat, Yn as Check, ar as Building2, mn as FileText, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-D6kfhB0M.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Garantia30Anos-Dd_VPX7m.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/garantia-30-anos";
var ESCOPO = [
	{
		Icon: Building2,
		t: "Sistema estrutural (NBR 15575 — vida útil de projeto 50 anos)",
		d: "Pilares, vigas, lajes e fundações executados ou reforçados com responsável técnico (engenheiro civil CREA-PR) e ART."
	},
	{
		Icon: HardHat,
		t: "Reforço estrutural e recuperação de patologias",
		d: "Recuperação de pilares com concreto polimérico, reforço com fibra de carbono e injeção em trincas estruturais."
	},
	{
		Icon: FileText,
		t: "Projeto e contenção de fundação",
		d: "Estacas hélice contínua, blocos de coroamento e contenções com projeto assinado por engenheiro responsável."
	}
];
var CRITERIOS = [
	"Projeto estrutural assinado por engenheiro civil parceiro (CREA-PR) com ART (Anotação de Responsabilidade Técnica) válida.",
	"Contrato de manutenção preventiva anual ativo, com inspeção visual + ensaios não destrutivos quando aplicável.",
	"Uso conforme manual do proprietário (NBR 14037), sem sobrecarga acima do projeto.",
	"Notificação por escrito de qualquer anomalia estrutural (trincas ativas, recalques) em até 15 dias.",
	"Termo de garantia, ART e laudo de execução arquivados pelo cliente."
];
var NAO_COBERTO = [
	"Recalque por causa externa (escavações vizinhas, sinistros, alteração do lençol freático).",
	"Obras de terceiros que alterem cargas (paredes, mezaninos, equipamentos pesados não previstos).",
	"Falta de manutenção preventiva ou de inspeções estruturais no prazo acordado.",
	"Eventos da natureza fora do dimensionamento de projeto (terremotos, ventos extremos)."
];
var FAQS = [
	{
		q: "Quem é o responsável técnico nesta garantia?",
		a: "Um engenheiro civil parceiro registrado no CREA-PR assume a responsabilidade técnica via ART, conforme exigido pela Lei 6.496/1977. A Mestre dos Serviços faz a gestão da obra e a execução com sua equipe homologada."
	},
	{
		q: "Por que a garantia de 30 anos exige contrato preventivo?",
		a: "Sistemas estruturais têm vida útil de projeto de 50 anos pela NBR 15575, condicionada à manutenção descrita no manual do proprietário (NBR 14037). Sem inspeção periódica, a garantia estendida é perdida — assim como em garantias estendidas de fabricantes."
	},
	{
		q: "Vocês emitem ART e Manual do Proprietário?",
		a: "Sim. ART do engenheiro responsável e Manual do Proprietário (NBR 14037) com periodicidade de inspeções, materiais empregados e fornecedores são entregues ao cliente."
	},
	{
		q: "Esta garantia cobre obras já existentes?",
		a: "Apenas se for feito laudo estrutural inicial, eventuais reforços e a inclusão da estrutura no contrato preventivo. Para casos sem laudo, oferecemos a garantia padrão de 5 anos sobre o serviço executado."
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
			name: "Garantia de 30 anos",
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
var SERVICE_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Garantia estrutural de 30 anos via engenheiro responsável (NBR 15575)",
	serviceType: "Facility Management / Estrutural",
	url: `${SITE}${PATH}`,
	provider: { "@id": `${SITE}/#organization` },
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	].map((n) => ({
		"@type": "City",
		name: n
	})),
	termsOfService: `${SITE}/termos-orcamento-pre-aprovado`
};
var Garantia30Anos = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Garantia Estrutural de 30 Anos (NBR 15575) | Mestre dos Serviços Curitiba",
	description: "Garantia estrutural estendida de 30 anos para obras prediais em Curitiba e RMC, via engenheiro civil parceiro com ART. Critérios, escopo, FAQ — exige contrato de manutenção preventiva ativo.",
	keywords: "garantia 30 anos estrutural, NBR 15575, ART engenheiro curitiba, reforço estrutural condomínio",
	schemas: [
		BREADCRUMB,
		FAQ_SCHEMA,
		SERVICE_SCHEMA
	],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-14 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-8 w-8 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Garantia estrutural de 30 anos — Engenheiro responsável + ART"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg mb-4",
						children: ["Cobertura conforme NBR 15575 para sistema estrutural, via engenheiro civil parceiro.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " Validade condicionada a contrato de manutenção preventiva anual e uso conforme NBR 14037." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "garantia",
							label: "Avaliar minha obra com engenheiro",
							noticeClassName: "text-primary-foreground/70"
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-10 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-bold text-center mb-6",
					children: "Escopo da garantia estrutural"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-3 gap-4",
					children: ESCOPO.map(({ Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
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
			className: "py-10 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl grid md:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-secondary/40 bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary" }), " Critérios obrigatórios"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-sm text-foreground/85",
						children: CRITERIOS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c })]
						}, c))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-destructive/30 bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-lg font-bold text-foreground mb-3 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-destructive" }), " O que não é coberto"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-sm text-foreground/85",
						children: NAO_COBERTO.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-destructive",
								children: "×"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n })]
						}, n))
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-10 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold text-center mb-6",
						children: "Perguntas frequentes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-center text-foreground/65 mt-6",
						children: [
							"Conferir também: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/garantias",
								className: "underline text-primary",
								children: "tabela completa"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/garantia-15-anos",
								className: "underline text-primary",
								children: "garantia de 15 anos (impermeabilização)"
							}),
							"."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-secondary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container text-center max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-bold text-secondary-foreground mb-3",
						children: "Quer avaliar sua obra com um engenheiro parceiro?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "Visita técnica inicial a partir de R$ 99,99 + laudo estrutural sob orçamento."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "garantia",
							noticeClassName: "text-secondary-foreground/80"
						})
					})
				]
			})
		})
	]
});
//#endregion
export { Garantia30Anos as default };
