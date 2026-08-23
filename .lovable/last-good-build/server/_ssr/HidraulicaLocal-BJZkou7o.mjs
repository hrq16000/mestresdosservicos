import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Tn as Droplets, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { t as NotFound } from "./NotFound-DrIU-AIZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HidraulicaLocal-BJZkou7o.js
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
				slug: "champagnat",
				name: "Champagnat"
			},
			{
				slug: "jardim-botanico",
				name: "Jardim Botânico"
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
				slug: "maria-antonieta",
				name: "Maria Antonieta"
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
	"Conserto de vazamento em torneira, registro e descarga",
	"Desentupimento de pia, ralo, vaso e esgoto (cabo e máquina)",
	"Detecção não-destrutiva de vazamento (geofone) com mínimo de quebra",
	"Troca de torneiras, misturadores e metais Docol, Deca, Lorenzetti",
	"Instalação de vasos sanitários, cubas e louças Deca, Roca, Celite",
	"Instalação e troca de chuveiros, duchas e aquecedores Lorenzetti, Cardal",
	"Instalação de aquecedor a gás Bosch, Rinnai, Komeco e Inova",
	"Reparo e troca de caixa d'água, boia, tubulação e prumada",
	"Reparo de sifão, válvula, vedação e adaptação de pias",
	"Plantão emergencial 24h para vazamentos e entupimentos críticos"
];
var HidraulicaLocal = () => {
	const { citySlug, bairroSlug } = useParams();
	const city = citySlug ? CITIES[citySlug] : void 0;
	if (!city) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const bairro = bairroSlug ? city.bairros.find((b) => b.slug === bairroSlug) : void 0;
	if (bairroSlug && !bairro) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const where = bairro ? `${bairro.name}, ${city.name}` : city.name;
	const url = bairro ? `https://www.mestredosservicos.com.br/hidraulica/${city.slug}/${bairro.slug}` : `https://www.mestredosservicos.com.br/hidraulica/${city.slug}`;
	const title = bairro ? `Encanador em ${bairro.name} (${city.name}): Vazamento, Desentupimento e Aquecedor | Mestre dos Serviços` : `Encanador em ${city.name}: Vazamento, Desentupimento e Aquecedor 24h | Mestre dos Serviços`;
	const description = bairro ? `Encanador em ${bairro.name}, ${city.name}: vazamento, desentupimento, troca de torneira, chuveiro e instalação de aquecedor Bosch/Rinnai. A partir de R$ 99,99. WhatsApp.` : `Encanador em ${city.name}: vazamento, desentupimento, troca de louças e metais Deca/Docol, instalação de aquecedor Bosch/Rinnai. Plantão 24h. A partir de R$ 99,99. WhatsApp.`;
	const faqs = [
		{
			q: `Quanto custa um encanador em ${where}?`,
			a: `O atendimento começa em R$ 99,99 (visita + até 30 min de mão de obra). Reparos rápidos como troca de vedação, torneira ou registro ficam entre R$ 130 e R$ 280. Desentupimento simples de pia/ralo entre R$ 180 e R$ 350; com máquina elétrica ou esgoto, R$ 350 a R$ 690. Instalação de aquecedor a gás varia de R$ 480 a R$ 1.200 conforme o modelo (Bosch, Rinnai, Komeco). Orçamento por escrito antes da execução, conforme o CDC.`
		},
		{
			q: `Atendem emergência de vazamento ou entupimento em ${where}?`,
			a: `Sim. Temos plantão 24h para vazamentos com risco de alagamento, infiltração no vizinho de baixo e entupimentos de esgoto em ${where}. Chegada em até 60-90 minutos no horário comercial e mesmo dia/noite em emergências.`
		},
		{
			q: `Vocês fazem detecção de vazamento sem quebrar parede em ${where}?`,
			a: `Sim. Trabalhamos com geofone, gás traçador e câmera para localizar o ponto exato do vazamento, reduzindo drasticamente o serviço de pedreiro depois. Ideal para vazamentos em prumada, laje, piso aquecido e área molhada de apartamento.`
		},
		{
			q: `Instalam aquecedor a gás novo em ${where}?`,
			a: `Sim. Instalamos aquecedores Bosch, Rinnai, Komeco, Inova e Lorenzetti, tanto a gás natural quanto GLP. Fazemos dimensionamento, tubulação, exaustão e teste de estanqueidade conforme NBR 13103. Emitimos relatório técnico para o síndico/condomínio.`
		},
		{
			q: `Trocam louças e metais (Deca, Docol, Roca) em ${where}?`,
			a: `Sim. Substituímos vasos sanitários, cubas, bacias com caixa acoplada, misturadores, registros e chuveiros das principais marcas. Levamos as peças se preferir ou instalamos as que você já comprou. Garantia CDC no serviço executado.`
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
				name: "Hidráulica",
				item: "https://www.mestredosservicos.com.br/hidraulica"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: city.name,
				item: `https://www.mestredosservicos.com.br/hidraulica/${city.slug}`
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
				name: `Encanador em ${where} — Mestre dos Serviços`,
				description,
				city: city.name,
				url,
				service: "Hidráulica",
				niche: "hidraulica"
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
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: ["Encanador em ", where]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg mb-6",
									children: [
										"Vazamento, desentupimento, troca de louças e metais, instalação de aquecedor e plantão 24h em ",
										where,
										". Atendimento técnico com peças, garantia CDC e nota fiscal."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Hidráulica",
										defaultCity: city.name,
										defaultNeighborhood: bairro?.name,
										surface: bairro ? "hidraulica_bairro" : "hidraulica_cidade",
										label: `Chamar encanador em ${bairro ? bairro.name : city.name}`,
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
								children: ["Encanador por bairro em ", city.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: city.bairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/hidraulica/${city.slug}/${b.slug}`,
									className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
									children: ["Encanador em ", b.name]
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
										"Vazamento, entupimento ou aquecedor pifou em ",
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
										defaultService: "Hidráulica",
										defaultCity: city.name,
										defaultNeighborhood: bairro?.name,
										surface: bairro ? "hidraulica_bairro_final" : "hidraulica_cidade_final",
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
								to: "/hidraulica",
								className: "underline font-semibold",
								children: "← Voltar para o hub de Hidráulica"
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
export { HidraulicaLocal as default };
