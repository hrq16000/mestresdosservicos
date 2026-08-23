import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Yn as Check, xr as Armchair } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { i as montagemMoveisEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FurnitureAssemblyPageTemplate-Bj86tUj7.js
var import_jsx_runtime = require_jsx_runtime();
var FurnitureAssemblyPageTemplate = ({ neighborhood, city, citySlug }) => {
	const services = [
		"Montagem de guarda-roupas",
		"Montagem de camas box e beliches",
		"Montagem de estantes e racks",
		"Montagem de mesas de jantar",
		"Montagem de escrivaninhas",
		"Montagem de cômodas",
		"Desmontagem para mudança",
		"Remontagem pós-mudança",
		"Móveis planejados",
		"Móveis de escritório"
	];
	const cityUrl = `/montagem-moveis-${citySlug}`;
	const nearby = {
		curitiba: [
			"Batel",
			"Água Verde",
			"Centro",
			"Portão",
			"Boa Vista",
			"Cajuru"
		],
		"sao-jose-dos-pinhais": [
			"Centro",
			"Afonso Pena",
			"Guatupê",
			"Cidade Jardim",
			"Cruzeiro",
			"Pedro Moro"
		],
		colombo: [
			"Centro",
			"Maracanã",
			"Atuba",
			"Roça Grande",
			"Osasco",
			"Palmital"
		],
		pinhais: [
			"Centro",
			"Vargem Grande",
			"Weissópolis",
			"Emiliano Perneta",
			"Estância Pinhais"
		],
		araucaria: [
			"Centro",
			"Chapada",
			"Iguaçu",
			"Costeira",
			"Thomaz Coelho"
		],
		"campo-largo": [
			"Centro",
			"Ferraria",
			"Rondinha",
			"São Silvestre",
			"Jardim Bom Pastor"
		]
	}[citySlug] || [];
	const testimonials = montagemMoveisEnrichment(city).testimonials;
	const avgRating = (testimonials.reduce((s, t) => s + (t.rating ?? 5), 0) / testimonials.length).toFixed(1);
	const pageUrl = `https://www.mestredosservicos.com.br${cityUrl}`;
	const reviewSchema = {
		"@context": "https://schema.org",
		"@type": "Service",
		serviceType: "Montagem de Móveis",
		areaServed: {
			"@type": "City",
			name: city
		},
		provider: {
			"@type": "LocalBusiness",
			name: "Mestre dos Serviços",
			url: "https://www.mestredosservicos.com.br",
			aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: avgRating,
				reviewCount: testimonials.length,
				bestRating: "5",
				worstRating: "1"
			},
			review: testimonials.map((t) => ({
				"@type": "Review",
				author: {
					"@type": "Person",
					name: t.name
				},
				reviewRating: {
					"@type": "Rating",
					ratingValue: t.rating ?? 5,
					bestRating: "5"
				},
				reviewBody: t.text
			}))
		},
		url: pageUrl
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
				name: "Montagem de Móveis",
				item: "https://www.mestredosservicos.com.br/montagem-moveis"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: city,
				item: pageUrl
			},
			{
				"@type": "ListItem",
				position: 4,
				name: neighborhood,
				item: pageUrl
			}
		]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(reviewSchema)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumbSchema)
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `Montagem de Móveis - ${neighborhood}, ${city}`,
				description: `Montador profissional de móveis no ${neighborhood} em ${city}. Guarda-roupas, camas, estantes e mais.`,
				city,
				neighborhood,
				url: `https://www.mestredosservicos.com.br${cityUrl}`,
				service: "Montagem de Móveis"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16 md:py-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-8 w-8 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: ["Montagem de Móveis no ", neighborhood]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-secondary text-xl font-semibold mb-2",
										children: [city, " - PR"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: [
											"Montador profissional de móveis no bairro ",
											neighborhood,
											". Guarda-roupas, camas, estantes, escrivaninhas e muito mais com qualidade garantida."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: "Montagem de Móveis",
											defaultCity: city,
											defaultNeighborhood: neighborhood,
											placement: "hero",
											variant: "hero",
											size: "xl",
											noticeClassName: "text-primary-foreground/70"
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "bg-muted/30 py-3 border-b border-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "flex items-center gap-2 text-sm text-muted-foreground flex-wrap",
								itemScope: true,
								itemType: "https://schema.org/BreadcrumbList",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										itemProp: "itemListElement",
										itemScope: true,
										itemType: "https://schema.org/ListItem",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											itemProp: "item",
											className: "hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												itemProp: "name",
												children: "Início"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
											itemProp: "position",
											content: "1"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										itemProp: "itemListElement",
										itemScope: true,
										itemType: "https://schema.org/ListItem",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/montagem-moveis",
											itemProp: "item",
											className: "hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												itemProp: "name",
												children: "Montagem de Móveis"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
											itemProp: "position",
											content: "2"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										itemProp: "itemListElement",
										itemScope: true,
										itemType: "https://schema.org/ListItem",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: cityUrl,
											itemProp: "item",
											className: "hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												itemProp: "name",
												children: city
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
											itemProp: "position",
											content: "3"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										itemProp: "itemListElement",
										itemScope: true,
										itemType: "https://schema.org/ListItem",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											itemProp: "name",
											children: neighborhood
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
											itemProp: "position",
											content: "4"
										})]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "servicos-no-bairro",
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-4",
									children: ["Serviços de montagem no bairro ", neighborhood]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-center text-muted-foreground mb-8 max-w-2xl mx-auto",
									children: [
										"Atendemos o ",
										neighborhood,
										", em ",
										city,
										", com montagem e desmontagem completa de móveis residenciais e de escritório."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto",
									children: services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-foreground",
											children: [
												service,
												" no ",
												neighborhood
											]
										})]
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 max-w-3xl mx-auto text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground mb-4",
										children: [
											"Precisa de outros serviços além de montagem no ",
											neighborhood,
											"?"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: "/eletrica",
												className: "px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50",
												children: ["Eletricista no ", neighborhood]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: "/hidraulica",
												className: "px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50",
												children: ["Encanador no ", neighborhood]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: "/pintura",
												className: "px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50",
												children: ["Pintor no ", neighborhood]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: "/marido-de-aluguel",
												className: "px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50",
												children: ["Marido de aluguel no ", neighborhood]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
												to: "/informatica",
												className: "px-4 py-2 rounded-full bg-muted hover:bg-secondary/20 text-sm border border-border/50",
												children: ["Informática no ", neighborhood]
											})
										]
									})]
								})
							]
						})
					}),
					nearby.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "atendemos-este-bairro",
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-4",
										children: ["Atendemos este bairro e regiões vizinhas em ", city]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-center text-muted-foreground mb-8",
										children: [
											"Cobrimos o ",
											neighborhood,
											" e demais bairros de ",
											city,
											" com montador profissional. Veja regiões próximas:"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 md:grid-cols-3 gap-4",
										children: nearby.filter((b) => b !== neighborhood).map((bairro) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: cityUrl,
											title: `Montagem de móveis no ${bairro}, ${city}`,
											className: "flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-foreground text-sm",
												children: ["Montagem em ", bairro]
											})]
										}, bairro))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-8 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: cityUrl,
											className: "text-primary hover:underline font-medium",
											children: [
												"Ver montagem de móveis em todo ",
												city,
												" →"
											]
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: "Montagem de Móveis",
						city,
						neighborhood
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: [
										"Móvel chegou no ",
										neighborhood,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Orçamento grátis pelo WhatsApp!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Montagem de Móveis",
										defaultCity: city,
										defaultNeighborhood: neighborhood,
										placement: "final",
										variant: "default",
										size: "xl",
										noticeClassName: "text-secondary-foreground/80"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city,
						neighborhood,
						count: 6
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { FurnitureAssemblyPageTemplate as t };
