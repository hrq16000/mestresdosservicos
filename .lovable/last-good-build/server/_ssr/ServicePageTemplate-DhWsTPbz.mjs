import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as useLocation$1, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, Kn as ChevronRight, O as Star, Yn as Check, l as Wallet, n as X } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { s as startingAt } from "./servicePriceCatalog-RRX0FYIL.mjs";
import { t as PriceDisclaimer } from "./PriceDisclaimer-C_t7RZvL.mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { n as prefetchRoute, t as FacilitiesNav } from "./FacilitiesNav-CtX6d1F5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServicePageTemplate-D_gZ5z6D.js
var import_jsx_runtime = require_jsx_runtime();
var CategoryPricingBlock = ({ category }) => {
	const openQuiz = () => {
		if (typeof window === "undefined") return;
		trackClick({
			event: "agendar_whatsapp_click",
			category: "conversion",
			label: category,
			placement: "category_pricing_block",
			surface: "landing_category",
			service: category
		});
		window.dispatchEvent(new CustomEvent("mds-open-quiz"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-10 md:py-14 bg-muted/40 border-y border-border",
		"aria-labelledby": "pricing-block-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-5xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "pricing-block-title",
							className: "font-display text-2xl md:text-3xl font-bold mb-2",
							children: [category, ": a partir de R$ 99,99 · até 30 min"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-foreground/70 text-base md:text-lg",
							children: "Atendimento rápido em Curitiba e Região Metropolitana — orçamento sem compromisso pelo WhatsApp."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid md:grid-cols-2 gap-4 md:gap-6 mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
										className: "w-5 h-5 text-primary",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold",
										children: "Orçamento pelo WhatsApp"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-3xl font-bold text-primary mb-2",
									children: "100% grátis"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm text-foreground/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "w-4 h-4 text-primary mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), "Resposta rápida, sem compromisso"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "w-4 h-4 text-primary mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), "Envie fotos, vídeos e o defeito"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "w-4 h-4 text-primary mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), "Estimativa antes da visita"]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
										className: "w-5 h-5 text-primary",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold",
										children: "Visita técnica presencial"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-3xl font-bold mb-2",
									children: ["R$ 99,99", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium text-foreground/60",
										children: " · até 30 min"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-sm text-foreground/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "w-4 h-4 text-primary mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), "Diagnóstico técnico no local"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "w-4 h-4 text-primary mt-0.5 shrink-0",
												"aria-hidden": "true"
											}), "Orçamento detalhado por escrito"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "w-4 h-4 text-primary mt-0.5 shrink-0",
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Abatido 100%" }),
												" do valor final se aprovar o serviço"
											]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-center justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							onClick: openQuiz,
							className: "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: "w-5 h-5 mr-2",
								"aria-hidden": "true"
							}), "Agendar via WhatsApp"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1 text-xs md:text-sm text-foreground/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "w-4 h-4",
								"aria-hidden": "true"
							}), "Atendimento normalmente em até 24h"]
						})]
					})
				]
			})
		})
	});
};
var FacilitiesInlineLinks = ({ title = "Atendimentos relacionados", links, className = "" }) => {
	if (!links.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": title,
		className: `my-8 rounded-xl border border-border bg-muted/30 p-5 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-base md:text-lg font-semibold mb-3 text-foreground",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-wrap gap-2",
			role: "list",
			children: links.map(({ to, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
				to,
				onMouseEnter: () => prefetchRoute(to),
				onFocus: () => prefetchRoute(to),
				onTouchStart: () => prefetchRoute(to),
				className: "inline-flex items-center rounded-full border border-border bg-card px-3 py-1.5 text-xs md:text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
				children: label
			}) }, to))
		})]
	});
};
var ServicePageTemplate = ({ title, subtitle, description, icon: Icon, services, benefits, metaTitle, metaDescription, schemaData, relatedLinks, longIntro, howToSteps, included, notIncluded, priceTable, offerMinPrice, faqs, aggregateRating, midSlot, extraSections }) => {
	const { pathname } = useLocation$1();
	const inlineLinks = [
		{
			to: "/cidades-atendidas",
			label: "Todas as cidades"
		},
		{
			to: "/bairros-atendidos",
			label: "Bairros atendidos"
		},
		{
			to: "/curitiba",
			label: "Curitiba"
		},
		{
			to: "/sao-jose-dos-pinhais",
			label: "São José dos Pinhais"
		},
		{
			to: "/pinhais",
			label: "Pinhais"
		},
		{
			to: "/colombo",
			label: "Colombo"
		},
		{
			to: "/araucaria",
			label: "Araucária"
		},
		{
			to: "/facilities",
			label: "Facilities (B2B)"
		},
		{
			to: "/facilities/condominios",
			label: "Condomínios"
		},
		{
			to: "/facilities/imobiliarias",
			label: "Imobiliárias"
		},
		{
			to: "/garantias",
			label: "Garantias 1–30 anos"
		}
	].filter((l) => l.to !== pathname);
	const defaultBenefits = [
		"Profissionais qualificados",
		"Garantia no serviço",
		"Atendimento rápido",
		"Preço justo",
		"Equipamentos profissionais",
		"Orçamento sem compromisso"
	];
	/**
	* Preço do Offer alinhado aos cards visíveis: usa `offerMinPrice` quando
	* informado, senão o menor valor da tabela de preços exibida na página.
	* Fallback: R$ 99,99 (mínimo de acionamento por até 30 minutos).
	*/
	const parsedTablePrices = (priceTable ?? []).map((r) => {
		const m = r.price.replace(/\./g, "").match(/(\d+),(\d{2})|(\d+)/);
		if (!m) return NaN;
		return m[1] ? Number(`${m[1]}.${m[2]}`) : Number(m[3]);
	}).filter((n) => Number.isFinite(n) && n > 0);
	const schemaMinPrice = offerMinPrice ?? (parsedTablePrices.length > 0 ? Math.min(...parsedTablePrices) : 99.99);
	const schemaMinPriceLabel = `Valor inicial a partir de R$ ${schemaMinPrice.toFixed(2).replace(".", ",")}${schemaMinPrice === 99.99 ? " por até 30 minutos" : ""}. O valor final varia conforme complexidade, deslocamento e materiais.`;
	const serviceSchema = schemaData ? {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": schemaData.serviceName,
		"description": schemaData.serviceDescription,
		"url": schemaData.serviceUrl,
		"serviceType": schemaData.serviceType || schemaData.serviceName,
		"provider": {
			"@type": "LocalBusiness",
			"@id": "https://www.mestredosservicos.com.br/#organization",
			"name": "Mestre dos Serviços",
			"telephone": "+5541997452053",
			"address": {
				"@type": "PostalAddress",
				"addressLocality": "Curitiba",
				"addressRegion": "PR",
				"addressCountry": "BR"
			},
			...aggregateRating ? { aggregateRating: {
				"@type": "AggregateRating",
				ratingValue: aggregateRating.ratingValue.toFixed(1),
				reviewCount: aggregateRating.reviewCount,
				bestRating: "5",
				worstRating: "1"
			} } : {}
		},
		"areaServed": [
			{
				"@type": "City",
				"name": "Curitiba"
			},
			{
				"@type": "City",
				"name": "São José dos Pinhais"
			},
			{
				"@type": "City",
				"name": "Pinhais"
			},
			{
				"@type": "City",
				"name": "Colombo"
			},
			{
				"@type": "City",
				"name": "Araucária"
			},
			{
				"@type": "City",
				"name": "Campo Largo"
			}
		],
		"offers": {
			"@type": "Offer",
			"priceCurrency": "BRL",
			"availability": "https://schema.org/InStock",
			"url": schemaData.serviceUrl,
			"price": schemaMinPrice.toFixed(2),
			"priceSpecification": {
				"@type": "PriceSpecification",
				"minPrice": schemaMinPrice.toFixed(2),
				"priceCurrency": "BRL",
				"description": schemaMinPriceLabel
			}
		},
		"hasOfferCatalog": {
			"@type": "OfferCatalog",
			"name": `Serviços de ${schemaData.serviceName}`,
			"itemListElement": services.map((service, index) => ({
				"@type": "Offer",
				"itemOffered": {
					"@type": "Service",
					"name": service
				},
				"position": index + 1
			}))
		}
	} : null;
	const breadcrumbSchema = schemaData ? {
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
				"name": "Serviços",
				"item": "https://www.mestredosservicos.com.br/servicos"
			},
			{
				"@type": "ListItem",
				"position": 3,
				"name": schemaData.serviceName,
				"item": schemaData.serviceUrl
			}
		]
	} : null;
	const howToSchema = howToSteps && howToSteps.length > 0 && schemaData ? {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name: `Como contratar ${schemaData.serviceName}`,
		description: `Passo a passo para contratar ${schemaData.serviceName} com a Mestre dos Serviços.`,
		step: howToSteps.map((s, i) => ({
			"@type": "HowToStep",
			position: i + 1,
			name: s.title,
			text: s.description
		}))
	} : null;
	const faqSchema = faqs && faqs.length > 0 ? {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.answer
			}
		}))
	} : null;
	const introParagraphs = Array.isArray(longIntro) ? longIntro : longIntro ? longIntro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [schemaData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		metaTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: metaTitle }),
		metaDescription && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: metaDescription
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: schemaData.serviceUrl
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(serviceSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbSchema)
		}),
		howToSchema && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(howToSchema)
		}),
		faqSchema && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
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
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, {
								tone: "inverted",
								className: "mb-6",
								items: [
									{
										name: "Início",
										href: "/"
									},
									{
										name: "Serviços",
										href: "/servicos"
									},
									{ name: title }
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-10 w-10 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl text-secondary font-semibold mb-4",
										children: subtitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: title,
											placement: "hero",
											variant: "hero",
											size: "lg",
											noticeClassName: "text-primary-foreground/70"
										})
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPricingBlock, { category: title }),
					introParagraphs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-w-3xl mx-auto prose prose-neutral dark:prose-invert",
								children: introParagraphs.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground/80 leading-relaxed mb-4 text-base md:text-lg",
									children: p
								}, i))
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Nossos Serviços"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: service
										})]
									}, index))
								})]
							})
						})
					}),
					howToSteps && howToSteps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-10",
									children: "Como funciona"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-6",
									children: howToSteps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "bg-card rounded-xl p-6 border border-border/50 shadow-card",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold flex-shrink-0",
												children: i + 1
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-foreground mb-2",
												children: step.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-foreground/70 text-sm leading-relaxed",
												children: step.description
											})] })]
										})
									}, i))
								})]
							})
						})
					}),
					(included || notIncluded) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6",
								children: [included && included.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/50 p-6 bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-display text-xl font-bold mb-4 flex items-center gap-2 text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary" }), " Incluso no serviço"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2",
										children: included.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2 text-foreground/80",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary mt-1 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it })]
										}, i))
									})]
								}), notIncluded && notIncluded.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/50 p-6 bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "font-display text-xl font-bold mb-4 flex items-center gap-2 text-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5 text-destructive" }), " Não incluso"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2",
										children: notIncluded.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2 text-foreground/80",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4 text-destructive mt-1 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it })]
										}, i))
									})]
								})]
							})
						})
					}),
					priceTable && priceTable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
										children: "Valores iniciais de referência"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-center text-foreground/60 mb-8 text-sm",
										children: "Valor inicial a partir de R$ 99,99 (até 30 min). O valor final varia conforme complexidade, deslocamento e materiais — confirmado por escrito antes de iniciar."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-hidden rounded-xl border border-border/50 bg-card",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-muted/50",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3 text-sm font-semibold text-foreground",
													children: "Serviço"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3 text-sm font-semibold text-foreground text-right",
													children: "Valor inicial"
												})] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: priceTable.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t border-border/50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "px-4 py-3 text-foreground/90",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-medium",
														children: row.item
													}), row.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-foreground/60 mt-0.5",
														children: row.note
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 text-right font-semibold text-foreground",
													children: startingAt(row.price)
												})]
											}, i)) })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceDisclaimer, { className: "mt-4 justify-center text-center" })
								]
							})
						})
					}),
					aggregateRating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto flex items-center justify-center gap-3 text-foreground/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex",
									children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: i < Math.round(aggregateRating.ratingValue) ? "h-5 w-5 fill-secondary text-secondary" : "h-5 w-5 text-muted-foreground" }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [aggregateRating.ratingValue.toFixed(1), "/5"] }),
										" com base em",
										" ",
										aggregateRating.reviewCount,
										" avaliações"
									]
								})]
							})
						})
					}),
					midSlot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-5xl",
							children: midSlot
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-8",
									children: "Por Que Escolher Nosso Serviço?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 md:grid-cols-3 gap-4",
									children: (benefits || defaultBenefits).map((benefit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-card rounded-xl p-4 shadow-card border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-6 w-6 text-secondary mx-auto mb-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-medium text-foreground",
											children: benefit
										})]
									}, index))
								})]
							})
						})
					}),
					faqs && faqs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Perguntas frequentes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										className: "group rounded-xl border border-border/50 bg-card p-4 [&_summary::-webkit-details-marker]:hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
											className: "cursor-pointer font-semibold text-foreground flex items-center justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f.question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5 transition-transform group-open:rotate-90 text-foreground/60" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-foreground/80 leading-relaxed",
											children: f.answer
										})]
									}, i))
								})]
							})
						})
					}),
					extraSections,
					inlineLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-8 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container max-w-4xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesInlineLinks, {
								title: `${title} também em bairros, cidades e Facilities`,
								links: inlineLinks
							})
						})
					}),
					relatedLinks && relatedLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: "Saiba Mais"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
									children: relatedLinks.map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: link.href,
										className: "bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground font-medium",
											children: link.label
										})
									}, index))
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, { service: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: "Precisa deste serviço?"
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
										defaultService: title,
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
						city: "Curitiba e Região",
						count: 6
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacilitiesNav, { currentPath: pathname }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
//#endregion
export { ServicePageTemplate as t };
