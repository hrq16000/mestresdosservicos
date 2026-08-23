import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Qn as Camera, Tn as Droplets, Yn as Check, _t as Monitor, dt as PaintBucket, r as Wrench, t as Zap } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs, t as buildLocalFaqSchema } from "./localFaqs-BJ4iUVnT.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NeighborhoodPageTemplate-dhwBVS-S.js
var import_jsx_runtime = require_jsx_runtime();
var BAIRRO_ROUTES = [
	{
		slug: "centro-curitiba",
		neighborhood: "Centro",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "batel-curitiba",
		neighborhood: "Batel",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "agua-verde-curitiba",
		neighborhood: "Água Verde",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "boa-vista-curitiba",
		neighborhood: "Boa Vista",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "boqueirao-curitiba",
		neighborhood: "Boqueirão",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "cajuru-curitiba",
		neighborhood: "Cajuru",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "portao-curitiba",
		neighborhood: "Portão",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "santa-felicidade-curitiba",
		neighborhood: "Santa Felicidade",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "xaxim-curitiba",
		neighborhood: "Xaxim",
		citySlug: "curitiba",
		city: "Curitiba"
	},
	{
		slug: "centro-sao-jose",
		neighborhood: "Centro",
		citySlug: "sao-jose-dos-pinhais",
		city: "São José dos Pinhais"
	},
	{
		slug: "afonso-pena-sao-jose",
		neighborhood: "Afonso Pena",
		citySlug: "sao-jose-dos-pinhais",
		city: "São José dos Pinhais"
	},
	{
		slug: "centro-pinhais",
		neighborhood: "Centro",
		citySlug: "pinhais",
		city: "Pinhais"
	},
	{
		slug: "centro-colombo",
		neighborhood: "Centro",
		citySlug: "colombo",
		city: "Colombo"
	},
	{
		slug: "centro-araucaria",
		neighborhood: "Centro",
		citySlug: "araucaria",
		city: "Araucária"
	},
	{
		slug: "centro-campo-largo",
		neighborhood: "Centro",
		citySlug: "campo-largo",
		city: "Campo Largo"
	}
];
var getBairroRoute = (neighborhood, citySlug) => BAIRRO_ROUTES.find((r) => r.citySlug === citySlug && r.neighborhood === neighborhood);
var getBairroRoutesByCity = (citySlug) => BAIRRO_ROUTES.filter((r) => r.citySlug === citySlug);
var NeighborhoodPageTemplate = ({ neighborhood, city, citySlug }) => {
	const services = [
		{
			icon: Zap,
			title: "Eletricista",
			href: "/eletrica"
		},
		{
			icon: Droplets,
			title: "Encanador",
			href: "/hidraulica"
		},
		{
			icon: PaintBucket,
			title: "Pintor",
			href: "/pintura"
		},
		{
			icon: Wrench,
			title: "Marido de Aluguel",
			href: "/marido-de-aluguel"
		},
		{
			icon: Monitor,
			title: "Informática",
			href: "/informatica"
		},
		{
			icon: Camera,
			title: "CFTV",
			href: "/cftv"
		}
	];
	const nearby = getBairroRoutesByCity(citySlug).filter((r) => r.neighborhood !== neighborhood);
	const currentSlug = getBairroRoute(neighborhood, citySlug)?.slug;
	const canonical = currentSlug ? `https://www.mestredosservicos.com.br/bairro/${currentSlug}` : `https://www.mestredosservicos.com.br/${citySlug}`;
	const faqs = getLocalFaqs({
		city,
		neighborhood
	});
	const faqSchema = buildLocalFaqSchema(faqs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(faqSchema)
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `Mestre dos Serviços - ${neighborhood}, ${city}`,
				description: `Marido de aluguel, elétrica, hidráulica, pintura, montagem e informática no ${neighborhood} em ${city}. A partir de R$ 99,99.`,
				city,
				neighborhood,
				url: canonical,
				service: "Marido de Aluguel"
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
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-8 w-8 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: ["Marido de Aluguel no ", neighborhood]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-secondary text-xl font-semibold mb-2",
										children: [city, " - Mestre dos Serviços"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: [
											"Serviços profissionais de elétrica, hidráulica, pintura, montagem, informática e segurança no bairro ",
											neighborhood,
											" em ",
											city,
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultCity: city,
											defaultNeighborhood: neighborhood,
											placement: "hero",
											variant: "hero",
											size: "lg",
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
								className: "flex items-center gap-2 text-sm text-muted-foreground",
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
											to: "/locais",
											itemProp: "item",
											className: "hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												itemProp: "name",
												children: "Locais"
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
											to: `/${citySlug}`,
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
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: ["Serviços no bairro ", neighborhood]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-center text-muted-foreground mb-8 max-w-2xl mx-auto",
									children: [
										"Conheça os serviços que ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["atendemos no ", neighborhood] }),
										", em ",
										city,
										": clique e veja preços, prazos e como solicitar."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto",
									children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: service.href,
										title: `${service.title} no ${neighborhood}, ${city}`,
										className: "flex flex-col items-center gap-3 bg-muted/50 rounded-xl p-6 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(service.icon, { className: "h-8 w-8 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-foreground text-center",
											children: [
												service.title,
												" no ",
												neighborhood
											]
										})]
									}, service.href))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city,
						neighborhood
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "atendemos-este-bairro",
						className: "py-16 bg-background border-t border-border/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-4",
										children: [
											"Atendemos este bairro: ",
											neighborhood,
											", ",
											city
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-center text-muted-foreground mb-8",
										children: [
											"Cobrimos todas as ruas do ",
											neighborhood,
											" e bairros vizinhos em ",
											city,
											". Veja outras regiões com atendimento rápido:"
										]
									}),
									nearby.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 md:grid-cols-3 gap-3",
										children: nearby.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: `/bairro/${b.slug}`,
											title: `Marido de aluguel no ${b.neighborhood}, ${city}`,
											className: "flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-foreground text-sm",
												children: ["Marido de aluguel no ", b.neighborhood]
											})]
										}, b.slug))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-8 text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: `/${citySlug}`,
											className: "text-primary hover:underline font-medium",
											children: [
												"Ver todos os bairros atendidos em ",
												city,
												" →"
											]
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-6",
									children: [
										"Por que contratar no ",
										neighborhood,
										"?"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [
										"Atendimento rápido na região",
										"Profissionais que conhecem o bairro",
										"Sem taxa de deslocamento",
										"Orçamento gratuito",
										"Garantia no serviço",
										"Pagamento facilitado"
									].map((benefit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: benefit
										})]
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "faq",
						className: "py-16 bg-background scroll-mt-20",
						"aria-labelledby": "faq-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "faq-heading",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: [
									"Perguntas frequentes — ",
									neighborhood,
									", ",
									city
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "group rounded-xl border border-border/60 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "cursor-pointer font-semibold text-foreground flex justify-between items-center",
										children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary transition-transform group-open:rotate-180",
											children: "⌄"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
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
										"Precisa de um serviço no ",
										neighborhood,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: [
										"Serviços a partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" (até 30 minutos)"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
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
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
//#endregion
export { NeighborhoodPageTemplate as t };
