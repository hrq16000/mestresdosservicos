import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { A as Sofa, Hn as CircleCheck, P as ShieldCheck, Qn as Camera, Tn as Droplets, Yt as House, a as Wind, ar as Building2, dt as PaintBucket, f as Users, k as Sparkles, r as Wrench, sr as Briefcase, t as Zap } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-BIgaEeSE.mjs";
import { t as FacilitiesPageShell } from "./FacilitiesPageShell-DYyqgM_l.mjs";
import { t as B2BWhatsAppCTA } from "./B2BWhatsAppCTA-TjrNvQdi.mjs";
import { t as GarantiaBadge } from "./GarantiaBadge-C9dWpk2H.mjs";
import { t as B2BCnpjQuickForm } from "./B2BCnpjQuickForm-Bfw4cd6W.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Facilities-CdWofJSX.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var PATH = "/facilities";
var URL = `${SITE}${PATH}`;
var HARD = [
	{
		Icon: Zap,
		label: "Elétrica predial",
		to: "/eletrica"
	},
	{
		Icon: Droplets,
		label: "Hidráulica predial",
		to: "/hidraulica"
	},
	{
		Icon: Wind,
		label: "Ar-condicionado e PMOC",
		to: "/ar-condicionado"
	},
	{
		Icon: Camera,
		label: "CFTV e segurança",
		to: "/cftv"
	},
	{
		Icon: PaintBucket,
		label: "Pintura e revestimentos",
		to: "/pintura"
	},
	{
		Icon: Wrench,
		label: "Manutenção corretiva e preventiva",
		to: "/marido-de-aluguel"
	}
];
var SOFT = [
	{
		Icon: Sparkles,
		label: "Limpeza técnica pós-obra",
		to: "/contato"
	},
	{
		Icon: Sofa,
		label: "Montagem e mudanças internas",
		to: "/montagem-moveis"
	},
	{
		Icon: ShieldCheck,
		label: "Laudos NR-10 / NR-13 / SPDA",
		to: "/garantias"
	},
	{
		Icon: Building2,
		label: "Gestão de prestadores",
		to: "/hub-prestadores"
	}
];
var SEGMENTOS = [
	{
		Icon: Building2,
		label: "Condomínios",
		to: "/facilities/condominios",
		desc: "Síndicos, administradoras, PMOC, plantão e SLA mensal."
	},
	{
		Icon: Briefcase,
		label: "Imobiliárias",
		to: "/facilities/imobiliarias",
		desc: "Vistoria, laudo fotográfico e reparos pré-locação."
	},
	{
		Icon: House,
		label: "Alto padrão",
		to: "/facilities/alto-padrao",
		desc: "Residências premium, sigilo e profissionais selecionados."
	},
	{
		Icon: Users,
		label: "Empresas e clínicas",
		to: "/contato",
		desc: "Lojas, escritórios e clínicas — corretiva e preventiva."
	}
];
var FAQS = [
	{
		q: "O que é uma empresa de facilities?",
		a: "Empresa de facilities (ou facility management) é a que centraliza a gestão de manutenção predial e serviços de apoio — elétrica, hidráulica, ar-condicionado, limpeza técnica, CFTV, montagens e mais — em um único contrato. Reduz custo administrativo do gestor e padroniza qualidade, SLA e garantia."
	},
	{
		q: "Vocês atendem condomínios em Curitiba?",
		a: "Sim. Atendemos condomínios residenciais e comerciais em Curitiba e RMC (São José dos Pinhais, Pinhais, Colombo, Araucária, Campo Largo e Piraquara) em modelo avulso ou contrato mensal com SLA e plantão 24h."
	},
	{
		q: "Existe fidelidade obrigatória?",
		a: "Não. Diferente de grandes terceirizadoras, trabalhamos com contratos mensais flexíveis (renovação automática mensal) ou atendimentos avulsos. O gestor decide o modelo que faz sentido para o ativo."
	},
	{
		q: "Qual é o valor mínimo de visita técnica B2B?",
		a: "A partir de R$ 99,99 por até 30 minutos. Para visita técnica com execução: mínimo de R$ 99,99 (valor da visita) + valor do serviço executado, sempre orçado e pré-aprovado antes da execução, conforme nossos Termos de Orçamento."
	},
	{
		q: "Quais garantias vocês oferecem em obras prediais?",
		a: "1 ano para reparos pontuais, 3 anos para serviços técnicos, 5 anos para instalações elétricas e hidráulicas novas (NBR 5410 e 5626), 15 anos para impermeabilização (NBR 15575) e até 30 anos para sistemas estruturais executados via engenheiros parceiros com ART (CREA-PR)."
	},
	{
		q: "Vocês emitem nota fiscal e atendem com CNPJ?",
		a: "Sim. Emitimos NFS-e (CNPJ 41.723.708/0001-58) e atendemos administradoras de condomínio, imobiliárias e empresas em geral com faturamento mensal consolidado."
	}
];
var SERVICE_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Facilities, Manutenção Predial e Gestão de Serviços",
	serviceType: "Facility Management",
	url: URL,
	provider: { "@id": `${SITE}/#organization` },
	audience: {
		"@type": "BusinessAudience",
		audienceType: "Síndicos, administradoras de condomínios, imobiliárias e empresas"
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
	],
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		name: "Hard e Soft Services",
		itemListElement: [...HARD, ...SOFT].map((s, i) => ({
			"@type": "Offer",
			position: i + 1,
			itemOffered: {
				"@type": "Service",
				name: s.label,
				url: `${SITE}${s.to}`
			}
		}))
	},
	offers: {
		"@type": "Offer",
		priceCurrency: "BRL",
		availability: "https://schema.org/InStock",
		priceSpecification: {
			"@type": "PriceSpecification",
			minPrice: "99.99",
			priceCurrency: "BRL",
			description: "Visita técnica mínima: R$ 99,99 (até 30 min) + valor do serviço executado"
		}
	}
};
var BREADCRUMB = {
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
		name: "Facilities",
		item: URL
	}]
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
var Facilities = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FacilitiesPageShell, {
	path: PATH,
	title: "Facilities, Manutenção Predial e Gestão de Serviços em Curitiba | Mestre dos Serviços",
	description: "Empresa de facilities em Curitiba e RMC: manutenção predial, PMOC, zeladoria, plantão 24h, laudos e gestão de serviços para condomínios, imobiliárias e empresas. Hard + Soft Services com SLA, CNPJ e garantia escrita.",
	keywords: "facilities curitiba, manutenção predial curitiba, empresa de facilities, gestão predial, zeladoria curitiba, PMOC, condomínio, imobiliária",
	schemas: [
		SERVICE_SCHEMA,
		BREADCRUMB,
		FAQ_SCHEMA
	],
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-16 md:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-4xl text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-semibold mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "h-4 w-4" }), " B2B • Condomínios • Imobiliárias • Empresas"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
						children: "Facilities e Manutenção Predial em Curitiba e Região Metropolitana"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-primary-foreground/85 text-lg mb-6",
						children: [
							"One-stop shop de serviços técnicos para ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "condomínios, imobiliárias e empresas" }),
							": elétrica, hidráulica, ar-condicionado, CFTV, pintura, drywall, montagens, laudos e plantão. Tudo em um único fornecedor — com SLA, CNPJ, NFS-e e garantia escrita por categoria."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary font-semibold mb-6",
						children: "A partir de R$ 99,99 (até 30 min) · Visita técnica + serviço sob orçamento pré-aprovado"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: "Facilities / Manutenção Predial B2B",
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
							label: "WhatsApp B2B (síndicos e imobiliárias)",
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
					children: "Por que somos a melhor escolha vs. grandes terceirizadoras"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: [
						{
							t: "Preço transparente",
							d: "Tabela publicada a partir de R$ 99,99. Sem surpresa, sem letra miúda."
						},
						{
							t: "Sem fidelidade obrigatória",
							d: "Atendimento avulso ou contrato mensal flexível — você escolhe."
						},
						{
							t: "WhatsApp em minutos",
							d: "Atendimento humano, sem URA, com técnico designado por chamado."
						},
						{
							t: "Equipe multidisciplinar",
							d: "Elétrica, hidráulica, refrigeração, pintura, CFTV e mais em um só fornecedor."
						},
						{
							t: "Garantia escrita",
							d: "1 a 30 anos por categoria, com nota fiscal e termo entregue ao gestor."
						},
						{
							t: "Cobertura local total",
							d: "Curitiba e toda a RMC. Plantão 24h para emergências contratadas."
						}
					].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground",
								children: b.t
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/75",
							children: b.d
						})]
					}, b.t))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
						children: "Segmentos que atendemos"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-foreground/65 mb-8",
						children: "Soluções desenhadas para cada perfil de cliente B2B."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-4",
						children: SEGMENTOS.map(({ Icon, label, to, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to,
							className: "group rounded-xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-md transition",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 mb-3 rounded-lg bg-secondary/15 text-primary flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display font-bold text-foreground group-hover:text-primary mb-1",
									children: label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-foreground/70",
									children: desc
								})
							]
						}, to))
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
					children: "Catálogo de serviços"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl font-bold mb-1",
								children: "Hard Services"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/65 mb-4",
								children: "Manutenção técnica que envolve sistemas físicos do imóvel."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: HARD.map(({ Icon, label, to }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to,
									className: "flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition text-foreground/85 hover:text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
								}) }, to))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl font-bold mb-1",
								children: "Soft Services"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/65 mb-4",
								children: "Serviços de apoio e operação do ativo."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: SOFT.map(({ Icon, label, to }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to,
									className: "flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition text-foreground/85 hover:text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
								}) }, to))
							})
						]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-muted/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold text-center mb-3",
						children: "Garantias publicadas por categoria"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-foreground/65 mb-8",
						children: [
							"Transparência total. Veja a ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/garantias",
								className: "underline text-primary",
								children: "tabela completa"
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 1,
								cobertura: "Reparos pontuais"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 3,
								cobertura: "Serviços técnicos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 5,
								cobertura: "Instalações novas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 15,
								cobertura: "Impermeabilização"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GarantiaBadge, {
								anos: 30,
								cobertura: "Estrutural via engenheiro"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-xs text-foreground/65 mt-4 max-w-3xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Importante:" }),
							" garantias estendidas (5, 15 e 30 anos) são válidas somente com ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/checklist-pmoc",
								className: "underline text-primary",
								children: "contrato de manutenção preventiva"
							}),
							" ativo, conforme termo entregue ao cliente. ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/garantia-15-anos",
								className: "underline text-primary",
								children: "15 anos"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/facilities/garantia-30-anos",
								className: "underline text-primary",
								children: "30 anos"
							}),
							"."
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-12 bg-background",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
					children: "Perguntas frequentes B2B"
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
			className: "py-12 bg-muted/30",
			id: "orcamento-cnpj",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container max-w-5xl grid lg:grid-cols-2 gap-8 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold mb-3",
						children: "Solicite um orçamento B2B com CNPJ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground/80 mb-4",
						children: "Preencha os dados da sua empresa, condomínio ou administradora e nós abrimos o WhatsApp B2B com seu protocolo já gerado. Resposta humana em minutos, das 8h às 22h."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "space-y-2 text-sm text-foreground/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"• ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/o-que-e-facilities",
									className: "underline text-primary",
									children: "O que é facilities?"
								}),
								" — guia completo"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"• ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/manutencao-predial-curitiba",
									className: "underline text-primary",
									children: "Manutenção predial em Curitiba"
								}),
								" — corretiva, preventiva e preditiva"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"• ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/zeladoria-predial-curitiba",
									className: "underline text-primary",
									children: "Zeladoria predial"
								}),
								" — rotina operacional e relatório"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"• ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/facilities/abrir-chamado",
									className: "underline text-primary",
									children: "Funil estruturado B2B"
								}),
								" — chamado com SLA e protocolo"
							] })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BCnpjQuickForm, {
					segment: "condominio",
					surface: "facilities_hub"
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
						children: "Pronto para padronizar a manutenção do seu ativo?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-secondary-foreground/85 mb-5",
						children: "Fale com um especialista B2B agora e receba uma proposta personalizada."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B2BWhatsAppCTA, {
							segment: "condominio",
							size: "xl",
							noticeClassName: "text-secondary-foreground/80"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: "/facilities/checklist-pmoc",
							className: "text-sm text-secondary-foreground/90 underline",
							children: "Ou baixe o checklist PMOC + orçamento rápido →"
						})]
					})
				]
			})
		})
	]
});
//#endregion
export { Facilities as default };
