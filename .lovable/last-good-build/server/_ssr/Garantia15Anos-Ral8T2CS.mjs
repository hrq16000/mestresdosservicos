import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { P as ShieldCheck, Tn as Droplets, Yn as Check, ar as Building2, t as Zap, ut as PaintRoller, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-D6kfhB0M.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Garantia15Anos-Ral8T2CS.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/garantia-15-anos";
var ESCOPO = [
	{
		Icon: Building2,
		t: "Impermeabilização (lajes, terraços, sacadas)",
		d: "Manta asfáltica + argamassa polimérica conforme NBR 9574/9575, com teste de carga e laudo fotográfico."
	},
	{
		Icon: Droplets,
		t: "Tratamento de infiltração em paredes externas",
		d: "Hidrofugante + revestimento elastomérico com garantia condicionada a inspeção anual."
	},
	{
		Icon: PaintRoller,
		t: "Revestimentos cerâmicos e porcelanatos profissionais",
		d: "Assentamento conforme NBR 13753/13755 com argamassa AC-III."
	},
	{
		Icon: Zap,
		t: "Sistemas elétricos prediais novos (sob avaliação)",
		d: "Quando executado com projeto, ART e termografia anual no contrato preventivo."
	}
];
var CRITERIOS = [
	"Contrato de manutenção preventiva anual ativo (inspeção fotográfica + limpeza de ralos/juntas).",
	"Uso normal do sistema, sem intervenções de terceiros sobre a área impermeabilizada.",
	"Estrutura sem patologias estruturais (trincas ativas) — confirmado por laudo no início do contrato.",
	"Notificação por escrito de qualquer infiltração ou patologia em até 30 dias do surgimento.",
	"Nota fiscal e termo de garantia assinados arquivados pelo cliente."
];
var NAO_COBERTO = [
	"Mau uso, vandalismo, obras de terceiros sobre a área protegida ou alterações estruturais.",
	"Intempéries fora do esperado (granizo extremo, alagamentos, vendaval acima do projeto).",
	"Falta de manutenção preventiva no prazo acordado (perde-se a garantia estendida).",
	"Manchas estéticas não associadas à estanqueidade do sistema."
];
var FAQS = [
	{
		q: "Por que a garantia de 15 anos exige manutenção preventiva?",
		a: "A NBR 15575 (Norma de Desempenho) prevê vida útil do sistema condicionada à manutenção. Sem inspeção anual, o sistema perde a cobertura estendida — assim como a garantia de fábrica de eletrodomésticos exige uso conforme manual."
	},
	{
		q: "Quanto custa o contrato de manutenção preventiva?",
		a: "Depende da área e do sistema. Para condomínios, costuma representar de 4% a 8% do valor do serviço executado por ano. Em residências alto padrão, partimos de R$ 99,99 por visita de inspeção."
	},
	{
		q: "Se eu vender o imóvel, a garantia continua válida?",
		a: "Sim, a garantia é vinculada ao imóvel e ao termo de garantia. O novo proprietário precisa renovar o contrato de manutenção preventiva no nome dele."
	},
	{
		q: "Como vocês comprovam o serviço executado?",
		a: "Entregamos relatório fotográfico antes/depois, nota fiscal, termo de garantia por escrito e ficha técnica das marcas de manta e argamassa utilizadas."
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
			name: "Garantia de 15 anos",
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
	name: "Impermeabilização com garantia de 15 anos (NBR 15575)",
	serviceType: "Facility Management / Impermeabilização",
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
var Garantia15Anos = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Garantia de 15 Anos (Impermeabilização NBR 15575) | Mestre dos Serviços Curitiba",
	description: "Garantia estendida de 15 anos para impermeabilização de lajes, terraços e revestimentos em Curitiba e RMC, conforme NBR 15575. Critérios, escopo por especialidade e FAQ — validade depende de contrato de manutenção preventiva.",
	keywords: "garantia 15 anos impermeabilização, NBR 15575, manutenção preventiva condomínio, impermeabilização laje curitiba",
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
						children: "Garantia de 15 anos — Impermeabilização e Revestimentos (NBR 15575)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg mb-4",
						children: ["Cobertura estendida em conformidade com a Norma de Desempenho da ABNT.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: " Validade condicionada a contrato de manutenção preventiva anual." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "garantia",
							label: "Quero saber se meu caso se enquadra",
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
					children: "Escopo por especialidade"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 gap-4",
					children: ESCOPO.map(({ Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-xl border border-border/60 bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-lg bg-secondary/15 text-primary flex items-center justify-center flex-shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground",
								children: t
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/70 ml-13 pl-1",
							children: d
						})]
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
								children: "tabela completa de garantias"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/garantia-30-anos",
								className: "underline text-primary",
								children: "garantia estrutural de 30 anos"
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
						children: "Solicite seu termo de garantia escrito"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "A partir de R$ 99,99 (até 30 min) na visita inicial de diagnóstico."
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
export { Garantia15Anos as default };
