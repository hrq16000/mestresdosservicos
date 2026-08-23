import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Yn as Check, st as PhoneCall } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { t as NotFound } from "./NotFound-DrIU-AIZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InterfonesLocal-DRI4JMkt.js
var import_jsx_runtime = require_jsx_runtime();
var CITIES = {
	curitiba: {
		name: "Curitiba",
		slug: "curitiba",
		bairros: [
			{
				slug: "batel",
				name: "Batel"
			},
			{
				slug: "agua-verde",
				name: "Água Verde"
			},
			{
				slug: "centro",
				name: "Centro"
			},
			{
				slug: "cabral",
				name: "Cabral"
			},
			{
				slug: "boa-vista",
				name: "Boa Vista"
			},
			{
				slug: "bigorrilho",
				name: "Bigorrilho"
			},
			{
				slug: "juveve",
				name: "Juvevê"
			},
			{
				slug: "portao",
				name: "Portão"
			},
			{
				slug: "santa-felicidade",
				name: "Santa Felicidade"
			},
			{
				slug: "ecoville",
				name: "Ecoville"
			},
			{
				slug: "rebouças",
				name: "Rebouças"
			},
			{
				slug: "alto-da-gloria",
				name: "Alto da Glória"
			}
		]
	},
	"sao-jose-dos-pinhais": {
		name: "São José dos Pinhais",
		slug: "sao-jose-dos-pinhais",
		bairros: [
			{
				slug: "centro",
				name: "Centro"
			},
			{
				slug: "afonso-pena",
				name: "Afonso Pena"
			},
			{
				slug: "cidade-jardim",
				name: "Cidade Jardim"
			},
			{
				slug: "boneca-do-iguacu",
				name: "Boneca do Iguaçu"
			}
		]
	},
	pinhais: {
		name: "Pinhais",
		slug: "pinhais",
		bairros: [
			{
				slug: "centro",
				name: "Centro"
			},
			{
				slug: "weissopolis",
				name: "Weissópolis"
			},
			{
				slug: "emiliano-perneta",
				name: "Emiliano Perneta"
			}
		]
	},
	colombo: {
		name: "Colombo",
		slug: "colombo",
		bairros: [{
			slug: "centro",
			name: "Centro"
		}, {
			slug: "maracana",
			name: "Maracanã"
		}]
	},
	araucaria: {
		name: "Araucária",
		slug: "araucaria",
		bairros: [{
			slug: "centro",
			name: "Centro"
		}, {
			slug: "costeira",
			name: "Costeira"
		}]
	},
	"campo-largo": {
		name: "Campo Largo",
		slug: "campo-largo",
		bairros: [{
			slug: "centro",
			name: "Centro"
		}]
	}
};
var SERVICES = [
	"Conserto de interfone com chiado, eco ou microfonia",
	"Interfone sem áudio ou que não aciona o portão",
	"Instalação e troca de videoporteiro (Intelbras IV 7010, HDL Sense)",
	"Migração para interfone IP com aplicativo no celular",
	"Reparo de central coletiva HDL Centrix e Intelbras TDMI",
	"Troca de fechadura eletromagnética e fecho elétrico do portão",
	"Reparo de fiação rompida, oxidada ou queimada por raio",
	"Reprogramação de prefixo, senha e nome no display",
	"Instalação de fonte estabilizada e no-break para central",
	"Plantão 24h para portão que não abre"
];
var InterfonesLocal = () => {
	const { citySlug, bairroSlug } = useParams();
	const city = citySlug ? CITIES[citySlug] : void 0;
	if (!city) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const bairro = bairroSlug ? city.bairros.find((b) => b.slug === bairroSlug) : void 0;
	if (bairroSlug && !bairro) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const where = bairro ? `${bairro.name}, ${city.name}` : city.name;
	const url = bairro ? `https://www.mestredosservicos.com.br/interfones/${city.slug}/${bairro.slug}` : `https://www.mestredosservicos.com.br/interfones/${city.slug}`;
	const title = bairro ? `Interfones em ${bairro.name} (${city.name}): Instalação e Conserto | Mestre dos Serviços` : `Interfones em ${city.name}: Instalação, Conserto e Manutenção | Mestre dos Serviços`;
	const description = bairro ? `Conserto e instalação de interfone em ${bairro.name}, ${city.name}: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco. Plantão 24h. WhatsApp.` : `Conserto e instalação de interfone em ${city.name}: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco. Plantão 24h. WhatsApp.`;
	const faqs = [
		{
			q: `Quanto custa consertar um interfone em ${where}?`,
			a: `O atendimento começa em R$ 99,99 (visita + até 30 min de mão de obra). Reparos simples como troca de monofone ou ajuste de central ficam entre R$ 150 e R$ 280. Instalação completa de videoporteiro varia de R$ 320 a R$ 690 dependendo do modelo (Intelbras, HDL, Amelco) e do estado da fiação. Orçamento por escrito antes da execução, conforme o CDC.`
		},
		{
			q: `Atendem interfone de prédio/condomínio em ${where}?`,
			a: `Sim. Trabalhamos com centrais coletivas Intelbras TDMI, HDL Centrix, Amelco, Khronos e similares. Fazemos reprogramação de apartamentos, troca de monofones, conserto de placa de central, instalação de no-break para a central e contratos de manutenção mensal para condomínios em ${where}.`
		},
		{
			q: `Vocês instalam videoporteiro novo em ${where}?`,
			a: `Sim. Instalamos videoporteiros Intelbras (linhas Allo, IV 7010, IV 7020), HDL Sense, Amelco e modelos IP que enviam imagem ao seu celular via app. Aproveitamos a fiação existente sempre que possível para reduzir custo.`
		},
		{
			q: `Demora quanto para o técnico chegar em ${where}?`,
			a: `Para emergências (portão preso, sem áudio), conseguimos atendimento no mesmo dia em ${where} dentro do horário comercial. Plantão 24h disponível para condomínios e situações de risco.`
		},
		{
			q: `Quais marcas de interfone vocês consertam?`,
			a: `Intelbras, HDL, Amelco, Thevear, Lider, Maxcom, Khronos, Citrox, Agcom, AGL, Genno e PPA. Caso o equipamento esteja fora de linha, propomos a substituição por modelo equivalente, sempre com orçamento prévio.`
		}
	];
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br/"
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Interfones",
				item: "https://www.mestredosservicos.com.br/interfones"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: city.name,
				item: `https://www.mestredosservicos.com.br/interfones/${city.slug}`
			},
			...bairro ? [{
				"@type": "ListItem",
				position: 4,
				name: bairro.name,
				item: url
			}] : []
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: url
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:type",
					content: "website"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqSchema)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(breadcrumbSchema)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `Interfones em ${where} — Mestre dos Serviços`,
				description,
				city: city.name,
				url,
				service: "Interfones",
				niche: "interfonia"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
										" ",
										where
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 mx-auto mb-4 bg-secondary/20 rounded-2xl flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: ["Interfones em ", where]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg mb-6",
									children: [
										"Conserto, instalação e manutenção de interfones residenciais, prediais, videoporteiros e sistemas IP em ",
										where,
										". Atendimento técnico com peças, garantia e nota fiscal."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Interfones",
										defaultCity: city.name,
										defaultNeighborhood: bairro?.name,
										surface: bairro ? "interfones_bairro" : "interfones_cidade",
										label: `Chamar técnico em ${bairro ? bairro.name : city.name}`,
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
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: ["O que fazemos em ", where]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-foreground",
										children: s
									})]
								}, s))
							})]
						})
					}),
					!bairro && city.bairros.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-4 text-center",
								children: ["Interfones por bairro em ", city.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: city.bairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/interfones/${city.slug}/${b.slug}`,
									className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
									children: ["Interfones em ", b.name]
								}, b.slug))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: ["Perguntas frequentes — ", where]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "bg-card rounded-lg border border-border/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "font-semibold cursor-pointer",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-foreground/80 leading-relaxed",
										children: f.a
									})]
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
									children: [
										"Interfone com problema em ",
										where,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-5",
									children: [
										"A partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" · diagnóstico no mesmo dia · garantia CDC."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Interfones",
										defaultCity: city.name,
										defaultNeighborhood: bairro?.name,
										surface: bairro ? "interfones_bairro_final" : "interfones_cidade_final",
										label: "Agendar via WhatsApp",
										variant: "default",
										size: "xl",
										placement: "final",
										noticeClassName: "text-secondary-foreground/80"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-3xl text-center text-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/interfones",
								className: "underline font-semibold",
								children: "← Voltar para o hub de Interfones"
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { InterfonesLocal as default };
