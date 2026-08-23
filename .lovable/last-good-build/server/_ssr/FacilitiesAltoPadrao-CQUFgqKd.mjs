import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, Nt as Lock, Yt as House, an as Gem, g as UserCheck, k as Sparkles } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DhM-3Urk.mjs";
import { t as GarantiaBadge } from "./GarantiaBadge-C9dWpk2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FacilitiesAltoPadrao-Bd_zaOJ9.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities/alto-padrao";
var PILARES = [
	{
		Icon: Gem,
		t: "Acabamento premium",
		d: "Materiais homologados de marca top-tier. Mão de obra com portfólio em residências e coberturas alto padrão."
	},
	{
		Icon: UserCheck,
		t: "Profissionais selecionados",
		d: "Técnicos com background check, uniforme e identificação. Atendimento educado e sigiloso."
	},
	{
		Icon: Lock,
		t: "Sigilo e LGPD",
		d: "Confidencialidade total sobre layout, rotina e equipamentos do imóvel. NDA quando solicitado."
	},
	{
		Icon: Sparkles,
		t: "Garantia estendida",
		d: "Garantias acima do CDC, com termo escrito por escopo executado e laudo fotográfico."
	}
];
var FAQS = [
	{
		q: "Vocês assinam NDA / termo de confidencialidade?",
		a: "Sim. Para clientes alto padrão assinamos termo de confidencialidade e seguimos protocolo de discrição (sem fotos públicas, sem identificação externa do veículo se solicitado)."
	},
	{
		q: "Atendem em condomínios fechados de alto padrão e coberturas?",
		a: "Sim. Acompanhamento de protocolo de entrada (lista, ART quando aplicável, EPI e proteção de área comum) em condomínios alto padrão em Curitiba."
	},
	{
		q: "Como funciona a garantia estendida?",
		a: "Conforme a categoria do serviço: 1 a 30 anos. Para retrofit elétrico/hidráulico oferecemos 5 anos; para impermeabilização, até 15 anos (NBR 15575). Detalhes em /garantias."
	},
	{
		q: "Os técnicos são da casa ou terceirizados?",
		a: "Equipe principal própria, com parceiros homologados para nichos específicos (engenheiro estrutural, marcenaria fina, automação residencial). Todos passam pelo mesmo processo de seleção e SLA."
	}
];
var SEG_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Manutenção e Reformas Alto Padrão",
	serviceType: "Luxury Home Maintenance",
	url: `${SITE}${PATH}`,
	provider: { "@id": `${SITE}/#organization` },
	audience: {
		"@type": "Audience",
		audienceType: "Residências e coberturas alto padrão"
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
			name: "Alto padrão",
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
var FacilitiesAltoPadrao = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Manutenção e Facilities Alto Padrão em Curitiba | Sigilo, Garantia e Acabamento Premium",
	description: "Serviços alto padrão em Curitiba para residências e coberturas premium: elétrica, hidráulica, pintura, automação e reformas com acabamento top-tier, sigilo, NDA e garantia estendida de 1 a 30 anos.",
	keywords: "reforma alto padrão curitiba, manutenção alto padrão, marido de aluguel premium, eletricista cobertura curitiba, garantia estendida obra",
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "h-8 w-8 text-secondary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
						children: "Manutenção Alto Padrão em Curitiba"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary-foreground/85 text-lg mb-5",
						children: "Para quem exige acabamento premium, sigilo e garantia estendida. Profissionais selecionados, materiais top-tier e termo escrito de garantia por escopo executado."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: "Facilities Alto Padrão",
							placement: "hero",
							variant: "hero",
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
					children: "Quatro pilares do serviço premium"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
					children: PILARES.map(({ Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						children: "Garantias estendidas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 3,
								cobertura: "Serviços técnicos premium"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 5,
								cobertura: "Retrofit elétrico / hidráulico"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 15,
								cobertura: "Impermeabilização (NBR 15575)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 30,
								cobertura: "Estrutural via engenheiro parceiro"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-sm text-foreground/65 mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/garantias",
							className: "underline text-primary",
							children: "Veja tabela completa de garantias"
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
					children: "O que faz um serviço ser alto padrão"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: [
						"Materiais com nota e marca top-tier",
						"Proteção integral da área de trabalho",
						"Limpeza fina pós-execução",
						"Comunicação por WhatsApp com gerente do chamado",
						"Agenda preferencial e janela curta",
						"Termo escrito de garantia por escopo",
						"Sigilo total e NDA sob demanda",
						"Laudo fotográfico antes/depois",
						"Pós-venda em 30 e 90 dias"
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
						children: "Solicite atendimento alto padrão"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "Visita técnica a partir de R$ 99,99. Orçamento detalhado em até 24h."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: "Facilities Alto Padrão",
							placement: "final",
							variant: "default",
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
export { FacilitiesAltoPadrao as default };
