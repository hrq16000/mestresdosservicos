import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, P as ShieldCheck, Yn as Check, r as Wrench } from "./_libs/lucide-react.mjs";
import { r as Header } from "./_ssr/Header-BjthitoM.mjs";
import { t as Footer } from "./_ssr/Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./_ssr/WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./_ssr/WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "./_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./_ssr/LocalServiceGallery-_JFhTs2Q.mjs";
import { t as LocalBusinessSchema } from "./_ssr/LocalBusinessSchema-DR0AgJfP.mjs";
import { t as NotFound } from "./_ssr/NotFound-DrIU-AIZ.mjs";
import { n as getServiceCityFaqs } from "./_ssr/serviceCityFaqs-CY3xk0Mv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DzbWhepV.js
var import_jsx_runtime = require_jsx_runtime();
var BrandCityPageTemplate = ({ brand, city, citySlug, niche, niceNiche, services, faqs = [] }) => {
	const url = `https://www.mestredosservicos.com.br/marca/${`${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${citySlug}`}`;
	const title = `${brand} em ${city} | Assistência ${niceNiche} — Mestre dos Serviços`;
	const description = `Atendimento ${brand} em ${city}: instalação, configuração e reparo de ${niceNiche.toLowerCase()}. Orçamento via WhatsApp a partir de R$ 99,99.`;
	const faqSchema = faqs.length > 0 ? {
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
	} : null;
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
					name: "twitter:card",
					content: "summary_large_image"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "twitter:title",
					content: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "twitter:description",
					content: description
				}),
				faqSchema && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqSchema)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `${brand} em ${city} — Mestre dos Serviços`,
				description,
				city,
				url,
				service: `Assistência ${brand}`,
				brands: [brand],
				niche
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
										city,
										" e Região"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: [
										"Assistência ",
										brand,
										" em ",
										city
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg mb-6",
									children: [
										"Técnicos especializados em ",
										brand,
										" para ",
										niceNiche.toLowerCase(),
										" — instalação, configuração e reparo a partir de R$ 99,99."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city,
										label: `Falar com técnico ${brand}`,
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
								children: [
									"Serviços ",
									brand,
									" em ",
									city
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-foreground",
										children: s
									})]
								}, s))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-3xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-7 w-7 text-secondary mx-auto mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: "Garantia de Mão de Obra"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Conforme CDC, com nota e termo de aceite."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-7 w-7 text-secondary mx-auto mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-1",
												children: "Técnicos Treinados"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													"Equipamentos ",
													brand,
													" originais e com diagnóstico documentado."
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-7 w-7 text-secondary mx-auto mb-2" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "font-semibold mb-1",
												children: [city, " e Região"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-muted-foreground",
												children: "Atendimento no mesmo dia em horário comercial."
											})
										]
									})
								]
							})
						})
					}),
					faqs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: [
									"Perguntas Frequentes — ",
									brand,
									" em ",
									city
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "bg-card rounded-lg border border-border/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "font-semibold cursor-pointer",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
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
										"Precisa de atendimento ",
										brand,
										" em ",
										city,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-5",
									children: [
										"A partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" · até 30 minutos · orçamento sem compromisso."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city,
										label: "Agendar via WhatsApp",
										variant: "default",
										size: "xl",
										noticeClassName: "text-secondary-foreground/80"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-secondary-foreground/70 mt-4",
									children: [
										"Veja também:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: `/${citySlug}`,
											className: "underline",
											children: ["Serviços em ", city]
										}),
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/contato",
											className: "underline",
											children: "Contato"
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city,
						count: 6
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var CITIES = [
	{
		city: "Curitiba",
		citySlug: "curitiba"
	},
	{
		city: "Pinhais",
		citySlug: "pinhais"
	},
	{
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais"
	},
	{
		city: "Colombo",
		citySlug: "colombo"
	},
	{
		city: "Piraquara",
		citySlug: "piraquara"
	},
	{
		city: "Araucária",
		citySlug: "araucaria"
	},
	{
		city: "Campo Largo",
		citySlug: "campo-largo"
	}
];
var BRANDS = [
	{
		brand: "Samsung",
		niche: "eletronicos",
		niceNiche: "Eletrônicos",
		services: [
			"Conserto de TV Samsung",
			"Troca de tela e backlight",
			"Reparo de placas",
			"Configuração Smart TV"
		]
	},
	{
		brand: "LG",
		niche: "eletronicos",
		niceNiche: "Eletrônicos",
		services: [
			"Conserto TV LG / OLED",
			"Troca de display",
			"Reparo de fonte",
			"Atualização firmware"
		]
	},
	{
		brand: "Brastemp",
		niche: "eletronicos",
		niceNiche: "Linha branca",
		services: [
			"Conserto geladeira Brastemp",
			"Conserto máquina de lavar",
			"Troca de placa eletrônica"
		]
	},
	{
		brand: "Consul",
		niche: "eletronicos",
		niceNiche: "Linha branca",
		services: [
			"Conserto geladeira Consul",
			"Conserto lava-louças",
			"Diagnóstico técnico"
		]
	},
	{
		brand: "Apple",
		niche: "informatica",
		niceNiche: "Informática Apple",
		services: [
			"Reparo MacBook",
			"Troca de tela iMac",
			"Recuperação de dados",
			"Upgrade SSD/RAM"
		]
	},
	{
		brand: "Dell",
		niche: "informatica",
		niceNiche: "Informática",
		services: [
			"Manutenção notebook Dell",
			"Troca de tela e teclado",
			"Upgrade SSD",
			"Limpeza interna"
		]
	},
	{
		brand: "Intelbras",
		niche: "cftv",
		niceNiche: "CFTV e Segurança",
		services: [
			"Instalação de câmeras Intelbras",
			"Configuração DVR/NVR",
			"Acesso remoto Intelbras Mibo",
			"Manutenção CFTV"
		]
	},
	{
		brand: "Hikvision",
		niche: "cftv",
		niceNiche: "CFTV",
		services: [
			"Instalação Hikvision",
			"Configuração Hik-Connect",
			"Reparo de NVR",
			"Cabeamento estruturado"
		]
	},
	{
		brand: "TP-Link",
		niche: "informatica",
		niceNiche: "Redes Wi-Fi",
		services: [
			"Instalação Deco Mesh",
			"Configuração roteador",
			"Repetidores e access points",
			"Diagnóstico de rede"
		]
	},
	{
		brand: "Bosch",
		niche: "hidraulica",
		niceNiche: "Aquecimento Bosch",
		services: [
			"Instalação aquecedor Bosch",
			"Manutenção preventiva",
			"Troca de queimador",
			"Reparo de display"
		]
	},
	{
		brand: "Suvinil",
		niche: "pintura",
		niceNiche: "Pintura Suvinil",
		services: [
			"Pintura residencial Suvinil",
			"Texturas e efeitos",
			"Reparos em parede",
			"Pintura predial"
		]
	},
	{
		brand: "Makita",
		niche: "marido-aluguel",
		niceNiche: "Reparos com ferramentas Makita",
		services: [
			"Pequenos reparos",
			"Furação e fixação",
			"Montagem de móveis",
			"Manutenção predial"
		]
	}
];
var buildFaqs = (brand, city, niche, niceNiche) => getServiceCityFaqs({
	service: `Assistência ${niceNiche}`,
	city,
	niche,
	brand,
	emergency: true
});
var BRAND_CITY_CATALOG = BRANDS.flatMap((b) => CITIES.map((c) => ({
	slug: `${b.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${c.citySlug}`,
	brand: b.brand,
	city: c.city,
	citySlug: c.citySlug,
	niche: b.niche,
	niceNiche: b.niceNiche,
	services: b.services,
	faqs: buildFaqs(b.brand, c.city, b.niche, b.niceNiche)
})));
var findBrandCity = (slug) => BRAND_CITY_CATALOG.find((e) => e.slug === slug);
var MarcaCidade = () => {
	const { slug = "" } = useParams();
	const entry = findBrandCity(slug);
	if (!entry) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandCityPageTemplate, { ...entry });
};
var SplitComponent = MarcaCidade;
//#endregion
export { SplitComponent as component };
