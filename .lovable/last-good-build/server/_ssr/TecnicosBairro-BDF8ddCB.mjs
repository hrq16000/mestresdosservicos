import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Yn as Check, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs } from "./localFaqs-BJ4iUVnT.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { t as NotFound } from "./NotFound-DrIU-AIZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TecnicosBairro-BDF8ddCB.js
var import_jsx_runtime = require_jsx_runtime();
var TECNICOS_SERVICOS = {
	"marido-de-aluguel": {
		slug: "marido-de-aluguel",
		name: "Marido de Aluguel",
		pillarHref: "/marido-de-aluguel",
		description: "Pequenos reparos sob demanda: prateleiras, suportes, vazamentos pontuais, instalação de luminárias, fixação de TV.",
		bullets: [
			"Fixação de TV, prateleiras e quadros",
			"Pequenos reparos elétricos e hidráulicos",
			"Instalação de luminárias e suportes",
			"Montagem de móveis simples e ajustes",
			"Vedação de silicone, troca de vedação e dobradiças"
		]
	},
	eletrica: {
		slug: "eletrica",
		name: "Eletricista",
		pillarHref: "/eletrica",
		description: "Eletricista profissional para instalação e reparo: tomadas, disjuntores, fiação, quadros e iluminação.",
		bullets: [
			"Instalação de tomadas, interruptores e luminárias",
			"Troca de disjuntores e quadro de distribuição",
			"Reparo de curto-circuito e fiação queimada",
			"Instalação de chuveiro e ar-condicionado",
			"Manutenção elétrica preventiva"
		]
	},
	hidraulica: {
		slug: "hidraulica",
		name: "Encanador",
		pillarHref: "/hidraulica",
		description: "Encanador para vazamentos, desentupimento, troca de louças, registros e reparos hidráulicos no geral.",
		bullets: [
			"Conserto de vazamentos visíveis e ocultos",
			"Desentupimento de pia, ralo e vaso",
			"Instalação de torneiras, registros e válvulas",
			"Troca de louças sanitárias e duchas",
			"Reparo de coluna, sifão e caixa acoplada"
		]
	},
	"montagem-moveis": {
		slug: "montagem-moveis",
		name: "Montagem de Móveis",
		pillarHref: "/montagem-moveis",
		description: "Montador profissional para móveis Tok&Stok, Mobly, MadeiraMadeira, IKEA e planejados.",
		bullets: [
			"Montagem de guarda-roupa, cama e cômoda",
			"Montagem de mesa, escrivaninha e estante",
			"Móveis Tok&Stok, Mobly, MadeiraMadeira e IKEA",
			"Planejados sob medida",
			"Desmontagem para mudança"
		]
	},
	pintura: {
		slug: "pintura",
		name: "Pintor",
		pillarHref: "/pintura",
		description: "Pintor residencial para interiores, fachadas, retoques e textura. Suvinil, Coral, Sherwin-Williams.",
		bullets: [
			"Pintura interna e externa residencial",
			"Pintura de fachada e muro",
			"Massa corrida, gesso e textura",
			"Retoque pontual e troca de cor",
			"Preparação de superfície e lixamento"
		]
	}
};
var TECNICOS_BAIRROS = [
	{
		slug: "centro",
		name: "Centro",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "batel",
		name: "Batel",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "agua-verde",
		name: "Água Verde",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "bigorrilho",
		name: "Bigorrilho",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "boa-vista",
		name: "Boa Vista",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "cabral",
		name: "Cabral",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "juveve",
		name: "Juvevê",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "portao",
		name: "Portão",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "santa-felicidade",
		name: "Santa Felicidade",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "ecoville",
		name: "Ecoville",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "alto-da-gloria",
		name: "Alto da Glória",
		citySlug: "curitiba",
		cityName: "Curitiba"
	},
	{
		slug: "cristo-rei",
		name: "Cristo Rei",
		citySlug: "curitiba",
		cityName: "Curitiba"
	}
];
var BASE = "https://www.mestredosservicos.com.br";
var TecnicosBairro = () => {
	const { servicoSlug, bairroCidadeSlug } = useParams();
	const servico = servicoSlug ? TECNICOS_SERVICOS[servicoSlug] : void 0;
	if (!servico || !bairroCidadeSlug) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const bairro = TECNICOS_BAIRROS.find((b) => bairroCidadeSlug === `${b.slug}-${b.citySlug}`);
	if (!bairro) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const where = `${bairro.name}, ${bairro.cityName}`;
	const url = `${BASE}/tecnicos/${servico.slug}/${bairroCidadeSlug}`;
	const title = `${servico.name} em ${bairro.name} (${bairro.cityName}) | Mestre dos Serviços`;
	const description = `${servico.name} em ${where}: ${servico.description} A partir de R$ 99,99 (até 30 min). Garantia CDC e nota fiscal. WhatsApp.`;
	const baseFaqs = [
		{
			q: `Vocês atendem ${servico.name.toLowerCase()} no bairro ${bairro.name}?`,
			a: `Sim. Atendemos ${bairro.name}, ${bairro.cityName} todos os dias, com técnicos próximos da região para chegar mais rápido. Para emergências em horário comercial conseguimos visita no mesmo dia.`
		},
		{
			q: `Quanto custa ${servico.name.toLowerCase()} em ${where}?`,
			a: `O atendimento começa em R$ 99,99 cobrindo a visita técnica + até 30 minutos de mão de obra. Serviços maiores recebem orçamento por escrito antes da execução, em conformidade com o Código de Defesa do Consumidor.`
		},
		{
			q: `O técnico leva ferramenta e material?`,
			a: `Sim. O profissional chega uniformizado e identificado, com ferramenta própria e peças básicas de reposição. Materiais específicos (ex.: louça, fiação extensa, peças de marca) são cobrados à parte com nota.`
		},
		{
			q: `Vocês emitem nota fiscal e dão garantia em ${bairro.name}?`,
			a: `Sim. Emitimos nota fiscal eletrônica enviada por e-mail/WhatsApp e damos garantia mínima de 90 dias para a mão de obra (Art. 26 do CDC). Peças seguem garantia do fabricante.`
		}
	];
	const faqs = [...baseFaqs, ...getLocalFaqs({
		city: bairro.cityName,
		neighborhood: bairro.name,
		service: servico.name
	}).filter((g) => !baseFaqs.some((b) => b.q === g.q))];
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
				item: `${BASE}/`
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Técnicos",
				item: `${BASE}/tecnicos`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: servico.name,
				item: `${BASE}${servico.pillarHref}`
			},
			{
				"@type": "ListItem",
				position: 4,
				name: where,
				item: url
			}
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
				name: `${servico.name} em ${where} — Mestre dos Serviços`,
				description,
				city: bairro.cityName,
				url,
				service: servico.name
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
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: [
										servico.name,
										" em ",
										bairro.name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg mb-6",
									children: [
										servico.description,
										" Atendimento em ",
										where,
										" com garantia CDC e nota fiscal."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: servico.name,
										defaultCity: bairro.cityName,
										defaultNeighborhood: bairro.name,
										surface: `tecnicos_${servico.slug}_bairro`,
										label: `Chamar ${servico.name} em ${bairro.name}`,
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
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
									children: ["O que fazemos em ", bairro.name]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-3",
									children: servico.bullets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-foreground",
											children: b
										})]
									}, b))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: servico.pillarHref,
										className: "underline text-sm font-semibold",
										children: [
											"Ver todos os serviços de ",
											servico.name,
											" →"
										]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city: bairro.cityName,
						neighborhood: bairro.name,
						title: `${servico.name} em ${bairro.name}: fotos de atendimentos`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-4 text-center",
								children: [
									servico.name,
									" em outros bairros de ",
									bairro.cityName
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: TECNICOS_BAIRROS.filter((b) => b.citySlug === bairro.citySlug && b.slug !== bairro.slug).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/tecnicos/${servico.slug}/${b.slug}-${b.citySlug}`,
									className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
									children: [
										servico.name,
										" em ",
										b.name
									]
								}, `${b.slug}-${b.citySlug}`))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: [
									"Perguntas frequentes — ",
									servico.name,
									" em ",
									where
								]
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
										"Precisa de ",
										servico.name.toLowerCase(),
										" em ",
										bairro.name,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-5",
									children: [
										"A partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" · garantia CDC · nota fiscal."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: servico.name,
										defaultCity: bairro.cityName,
										defaultNeighborhood: bairro.name,
										surface: `tecnicos_${servico.slug}_bairro_final`,
										label: "Agendar via WhatsApp",
										variant: "default",
										size: "xl",
										placement: "final",
										noticeClassName: "text-secondary-foreground/80"
									})
								})
							]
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
export { TecnicosBairro as default };
