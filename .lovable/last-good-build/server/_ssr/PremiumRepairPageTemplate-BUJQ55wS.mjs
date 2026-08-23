import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Hn as CircleCheck, Kn as ChevronRight, Mn as Cpu, N as Shield, Vt as Laptop, b as Truck, j as Smartphone, r as Wrench } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs, t as buildLocalFaqSchema } from "./localFaqs-BJ4iUVnT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PremiumRepairPageTemplate-DgHYEZFj.js
var import_jsx_runtime = require_jsx_runtime();
var typeConfig = {
	macbook: {
		title: "Reparo MacBook",
		icon: Laptop,
		color: "text-blue-500",
		bgColor: "bg-blue-500/10",
		services: [
			"MacBook não liga / sem vídeo / não carrega",
			"Reparo em placa lógica",
			"Troca de teclado, bateria, tela e conectores",
			"Recuperação de dados",
			"Atualização de SSD e memória",
			"Limpeza e manutenção preventiva"
		],
		description: "Especialistas em reparo avançado de MacBook. Diagnóstico técnico profissional e reparo em placa lógica com microsolda.",
		keywords: "reparo macbook, conserto macbook, macbook não liga, placa lógica macbook"
	},
	iphone: {
		title: "Reparo iPhone",
		icon: Smartphone,
		color: "text-purple-500",
		bgColor: "bg-purple-500/10",
		services: [
			"Troca de tela, bateria e conectores",
			"iPhone que não liga ou reinicia",
			"Reparo avançado em placa (microsolda)",
			"Recuperação de dados",
			"Troca de câmera e alto-falante",
			"Problemas com Touch ID / Face ID"
		],
		description: "Do básico ao avançado. Reparo de iPhone com peças de qualidade e garantia. Microsolda para casos complexos.",
		keywords: "reparo iphone, conserto iphone, tela iphone, bateria iphone, iphone não liga"
	},
	"placa-de-video": {
		title: "Reparo Placa de Vídeo",
		icon: Cpu,
		color: "text-green-500",
		bgColor: "bg-green-500/10",
		services: [
			"GPU sem vídeo, artefatos, aquecimento",
			"Reparo em chipset, memória e VRM",
			"Reballing e reflow profissional",
			"Troca de pasta térmica e thermal pads",
			"Diagnóstico completo antes da entrega",
			"Teste de stress após reparo"
		],
		description: "Reparo eletrônico de verdade em placas de vídeo. Não é gambiarra - é diagnóstico técnico + reparo profissional.",
		keywords: "reparo placa de vídeo, conserto gpu, placa de vídeo artefato, gpu não funciona"
	}
};
var PremiumRepairPageTemplate = ({ city, citySlug, type }) => {
	const config = typeConfig[type];
	const Icon = config.icon;
	const serviceSchema = {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": `${config.title} em ${city}`,
		"description": config.description,
		"provider": {
			"@type": "LocalBusiness",
			"name": "Mestre dos Serviços",
			"telephone": "+5541997452053",
			"address": {
				"@type": "PostalAddress",
				"addressLocality": city,
				"addressRegion": "PR",
				"addressCountry": "BR"
			}
		},
		"areaServed": {
			"@type": "City",
			"name": city
		},
		"offers": {
			"@type": "Offer",
			"availability": "https://schema.org/InStock",
			"priceSpecification": {
				"@type": "PriceSpecification",
				"priceCurrency": "BRL"
			}
		}
	};
	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		"itemListElement": [
			{
				"@type": "ListItem",
				"position": 1,
				"name": "Início",
				"item": "https://www.mestredosservicos.com.br"
			},
			{
				"@type": "ListItem",
				"position": 2,
				"name": "Assistência Premium",
				"item": "https://www.mestredosservicos.com.br/assistencia-premium"
			},
			{
				"@type": "ListItem",
				"position": 3,
				"name": `${config.title} ${city}`,
				"item": `https://www.mestredosservicos.com.br/reparo-${type}-${citySlug}`
			}
		]
	};
	const faqs = getLocalFaqs({
		city,
		service: config.title
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("title", { children: [
			config.title,
			" ",
			city,
			" | Reparo Especializado | Mestre dos Serviços"
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: `${config.title} em ${city}. ${config.description} Orçamento grátis. WhatsApp`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: `https://www.mestredosservicos.com.br/reparo-${type}-${citySlug}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: `${config.keywords}, ${city.toLowerCase()}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(serviceSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(buildLocalFaqSchema(faqs))
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16 md:py-24",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
								className: "flex items-center gap-2 text-sm text-primary-foreground/60 mb-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/",
										className: "hover:text-secondary",
										children: "Início"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/assistencia-premium",
										className: "hover:text-secondary",
										children: "Assistência Premium"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-secondary",
										children: [
											config.title,
											" ",
											city
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid lg:grid-cols-2 gap-12 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `inline-flex items-center gap-2 ${config.bgColor} px-4 py-2 rounded-full mb-6`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-5 w-5 ${config.color}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-semibold ${config.color}`,
											children: "Assistência Premium"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: [
											config.title,
											" em ",
											city
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl text-primary-foreground/80 mb-6",
										children: config.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: config.title,
											defaultCity: city,
											placement: "hero",
											variant: "hero",
											size: "xl",
											noticeClassName: "text-primary-foreground/70"
										})
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden lg:flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-64 h-64 ${config.bgColor} rounded-3xl flex items-center justify-center`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-32 w-32 ${config.color}` })
									})
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-3xl font-bold text-center mb-12",
								children: ["Serviços de ", config.title]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6",
								children: config.services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 p-4 bg-card border border-border/50 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground",
										children: service
									})]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-bold text-center mb-12",
								children: "Diferenciais Premium"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-3 gap-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center p-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-8 w-8 text-primary" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-lg mb-2",
												children: "Diagnóstico Técnico"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Análise completa do equipamento com equipamentos profissionais"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center p-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-8 w-8 text-secondary" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-lg mb-2",
												children: "Garantia no Serviço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground",
												children: "Todos os reparos com garantia de até 90 dias"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-center p-6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-8 w-8 text-green-500" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-lg mb-2",
												children: "Coleta em Domicílio"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-muted-foreground",
												children: ["Buscamos seu equipamento na sua casa em ", city]
											})
										]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: config.title,
						city
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-3xl font-bold text-primary-foreground mb-4",
									children: [
										"Precisa de ",
										config.title,
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 mb-8 max-w-2xl mx-auto",
									children: [
										"Entre em contato agora e receba um orçamento gratuito. Atendemos em toda ",
										city,
										" e região."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: config.title,
										defaultCity: city,
										placement: "final",
										variant: "hero",
										size: "xl",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city,
						count: 4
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
									config.title,
									" em ",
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
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { PremiumRepairPageTemplate as t };
