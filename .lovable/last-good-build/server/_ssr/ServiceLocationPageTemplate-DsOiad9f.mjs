import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { o as getUserLocation } from "./userLocation-9S0vb1V_.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Fn as Clock, Gt as Info, O as Star, Ot as MapPin, P as ShieldCheck, Yn as Check, er as CalendarClock, k as Sparkles, n as X, pr as BadgeDollarSign, r as Wrench, rt as Plus, vr as ArrowRight, x as TriangleAlert } from "../_libs/lucide-react.mjs";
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
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { n as getServiceCityFaqs, t as buildFaqPageSchema } from "./serviceCityFaqs-CY3xk0Mv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ServiceLocationPageTemplate-DsOiad9f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var List$1 = ({ items, tone }) => {
	const Icon = tone === "ok" ? Check : tone === "no" ? X : tone === "plus" ? Plus : Info;
	const color = tone === "ok" ? "text-primary" : tone === "no" ? "text-destructive" : tone === "plus" ? "text-secondary" : "text-muted-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2",
		children: items.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: `h-4 w-4 mt-0.5 shrink-0 ${color}`,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
		}, t))
	});
};
/**
* Bloco padrão obrigatório das páginas de serviço:
* valor inicial, tempo estimado, incluso / não incluso, acréscimos,
* observações e limitações, regra de visita técnica e CTA de agendamento.
*
* Mantém a mesma linguagem visual do restante do site (tokens semânticos),
* para padronizar páginas novas sem alterar a aparência das existentes.
*/
var ServiceStandardBlocks = ({ valorInicial, tempoEstimado, incluso, naoIncluso, acrescimos, observacoes, regraVisita, agendamentoHref = "#agendamento", id = "escopo" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
	id,
	className: "py-10 md:py-14",
	"aria-labelledby": `${id}-title`,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container mx-auto px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: `${id}-title`,
				className: "font-display text-2xl md:text-3xl font-bold mb-6",
				children: "Valor, prazo e escopo do serviço"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, {
								className: "h-4 w-4 text-primary",
								"aria-hidden": "true"
							}), " Valor inicial"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-2xl font-display font-bold",
							children: valorInicial
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Abatido do reparo quando o orçamento é aprovado."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-4 w-4 text-primary",
								"aria-hidden": "true"
							}), " Tempo estimado"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-2xl font-display font-bold",
							children: tempoEstimado
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-1",
							children: "Prazos maiores dependem de peça e são informados por escrito."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold mb-3",
							children: "O que está incluso"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List$1, {
							items: incluso,
							tone: "ok"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold mb-3",
							children: "O que não está incluso"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List$1, {
							items: naoIncluso,
							tone: "no"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold mb-3",
							children: "Acréscimos possíveis"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List$1, {
							items: acrescimos,
							tone: "plus"
						})]
					}),
					observacoes && observacoes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold mb-3",
							children: "Observações e limitações"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List$1, {
							items: observacoes,
							tone: "info"
						})]
					})
				]
			}),
			regraVisita && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-sm text-muted-foreground rounded-xl border border-border bg-muted/40 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-foreground",
						children: "Visita técnica / orçamento personalizado:"
					}),
					" ",
					regraVisita
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: agendamentoHref,
				className: "mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity",
				"data-no-quiz": "true",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), " Ir para o agendamento"]
			})
		]
	})
});
/**
* Banner dinâmico de emergência exibido em páginas de serviço+cidade(+marca).
*
* - Usa GPS/IP (cache em userLocation) para preencher o bairro automaticamente.
* - Pré-popula o quiz com mensagem de urgência: serviço + marca + bairro + cidade.
* - Visual de alerta (cor/animação) sem ser invasivo: desktop -> sticky topo da página,
*   mobile -> cartão acima do hero. CDC-compliant: NÃO promete prazo se não puder cumprir.
*/
var EmergencyBanner = ({ service, city, brand, headline = "Atendimento de emergência hoje", className }) => {
	const [neighborhood, setNeighborhood] = (0, import_react.useState)();
	(0, import_react.useEffect)(() => {
		const loc = getUserLocation();
		if (loc?.neighborhood) setNeighborhood(loc.neighborhood);
	}, []);
	const where = neighborhood ? `${neighborhood}, ${city}` : city;
	const urgencyService = `URGENTE — ${service}${brand ? ` ${brand}` : ""}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "alert",
		className: cn("relative overflow-hidden border border-destructive/30 bg-destructive/5", "rounded-xl px-4 py-3 md:px-5 md:py-4 shadow-sm", "flex flex-col md:flex-row md:items-center gap-3", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3 flex-1 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex h-9 w-9 items-center justify-center shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-destructive/30 animate-ping opacity-60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "relative inline-flex rounded-full h-9 w-9 bg-destructive text-destructive-foreground items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold text-sm md:text-base text-foreground leading-tight",
					children: [
						headline,
						" em ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-destructive",
							children: where
						}),
						brand && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: brand
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] md:text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), "Resposta no WhatsApp em minutos · A partir de R$ 99,99 · Sujeito à disponibilidade"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "md:flex-shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
				defaultService: urgencyService,
				defaultCity: city,
				defaultNeighborhood: neighborhood,
				label: brand ? `Emergência ${brand}` : "Chamar emergência",
				variant: "destructive",
				size: "default",
				showNotice: false,
				fullWidth: true
			})
		})]
	});
};
var CACHE_KEY = "mds:price-overrides:v1";
function readCache() {
	try {
		const raw = typeof window !== "undefined" && window.localStorage.getItem(CACHE_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function writeCache(map) {
	try {
		window.localStorage.setItem(CACHE_KEY, JSON.stringify(map));
	} catch {}
}
/**
* Busca os overrides gravados em `service_price_overrides` e mescla com o cache.
* Retorna imediatamente o cache local (SWR) e revalida em background.
*/
function usePriceOverrides(category) {
	const [overrides, setOverrides] = (0, import_react.useState)(() => readCache() ?? {});
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		(async () => {
			const { data: rows, error } = await supabase.rpc("get_service_price_overrides_public");
			if (cancelled || error || !rows) return;
			const next = { ...readCache() ?? {} };
			const data = rows.filter((row) => category ? row.key.startsWith(`${category}.`) : true);
			for (const row of data) {
				const partial = {};
				if (row.price) partial.price = row.price;
				if (row.duration) partial.duration = row.duration;
				if (row.item) partial.item = row.item;
				if (Object.keys(partial).length) next[row.key] = partial;
			}
			writeCache(next);
			setOverrides(next);
		})();
		return () => {
			cancelled = true;
		};
	}, [category]);
	return overrides;
}
var ServiceLocationPageTemplate = ({ service, serviceSlug, city, citySlug, icon: Icon, description, services, neighborhoods, niche, priceTable, priceCatalogCategory, processSteps, brands, differentials, testimonials, extraFaqs, extraSchemas, extraContent }) => {
	const overrides = usePriceOverrides(priceCatalogCategory);
	const mergedPriceTable = priceTable && priceCatalogCategory ? priceTable.map((row) => {
		const hit = Object.values(overrides).find((o) => o?.item === row.item);
		return hit ? {
			...row,
			price: hit.price ?? row.price,
			duration: hit.duration ?? row.duration,
			note: hit.note ?? row.note
		} : row;
	}) : priceTable;
	const baseFaqs = [
		{
			q: `Quanto custa ${service.toLowerCase()} em ${city}?`,
			a: `Os serviços de ${service.toLowerCase()} em ${city} começam a partir de R$ 99,99 para atendimentos de até 30 minutos. Para serviços mais complexos, fazemos um orçamento prévio sem compromisso pelo WhatsApp.`
		},
		{
			q: `Em quanto tempo o profissional chega em ${city}?`,
			a: `Em ${city} e região, na maioria dos bairros conseguimos enviar um profissional em até 30 minutos para emergências, sujeito à disponibilidade da agenda.`
		},
		{
			q: `Vocês atendem qual região de ${city}?`,
			a: `Atendemos ${service.toLowerCase()} em todos os bairros de ${city}, além de toda a Região Metropolitana de Curitiba (São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo).`
		},
		{
			q: `O serviço tem garantia?`,
			a: `Sim. Todos os serviços de ${service.toLowerCase()} executados em ${city} possuem garantia escrita conforme o Código de Defesa do Consumidor (CDC), com prazo mínimo de 90 dias para serviços duráveis.`
		}
	];
	const dynamic = niche ? getServiceCityFaqs({
		service,
		city,
		niche,
		emergency: true
	}) : [];
	const extras = extraFaqs ?? [];
	const faqs = [
		...baseFaqs,
		...extras.filter((e) => !baseFaqs.some((b) => b.q === e.q)),
		...dynamic.filter((d) => !baseFaqs.some((b) => b.q === d.q) && !extras.some((e) => e.q === d.q))
	];
	const faqSchema = buildFaqPageSchema(faqs);
	const pageUrl = `https://www.mestredosservicos.com.br/${serviceSlug}-${citySlug}`;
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
				name: service,
				item: `https://www.mestredosservicos.com.br/${serviceSlug}`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: city,
				item: pageUrl
			}
		]
	};
	const ratingCount = testimonials?.length ?? 0;
	const avgRating = ratingCount ? (testimonials.reduce((s, t) => s + (t.rating ?? 5), 0) / ratingCount).toFixed(1) : null;
	const reviewSchema = ratingCount ? {
		"@context": "https://schema.org",
		"@type": "Service",
		serviceType: service,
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
				reviewCount: ratingCount,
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
	} : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqSchema)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(breadcrumbSchema)
				}),
				reviewSchema && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(reviewSchema)
				}),
				(extraSchemas ?? []).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(s)
				}, i))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `${service} em ${city} | Mestre dos Serviços`,
				description,
				city,
				url: `https://www.mestredosservicos.com.br/${serviceSlug}-${citySlug}`,
				service,
				niche
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container pt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyBanner, {
							service,
							city
						})
					}),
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
										name: service,
										href: `/${serviceSlug}`
									},
									{ name: city }
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-3xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-center gap-3 mb-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-8 w-8 text-secondary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-8 w-8 text-secondary" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
										children: [
											service,
											" em ",
											city
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-secondary text-xl font-semibold mb-4",
										children: "Mestre dos Serviços"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg mb-8",
										children: description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: service,
											defaultCity: city,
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
											to: `/${serviceSlug}`,
											itemProp: "item",
											className: "hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												itemProp: "name",
												children: service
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
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Benefícios",
						className: "py-6 bg-background border-b border-border/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container grid grid-cols-1 md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeDollarSign, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground",
										children: "Valor inicial R$ 99,99"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Até 30 minutos de serviço — valor final conforme complexidade, deslocamento e materiais"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground",
										children: "Atendimento em até 30 min"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [city, " e região, conforme agenda"]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 rounded-xl border border-border/50 bg-card p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground",
										children: "Garantia conforme CDC"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Profissionais verificados"
									})] })]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
									children: [
										"Serviços de ",
										service,
										" em ",
										city
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: services.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: item
										})]
									}, index))
								})]
							})
						})
					}),
					processSteps && processSteps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/30",
						"aria-labelledby": "processo-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "processo-heading",
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
									children: [
										"Como funciona nosso ",
										service.toLowerCase(),
										" em ",
										city
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-muted-foreground mb-8",
									children: "Processo transparente, sem surpresas — do pedido à conclusão."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "grid grid-cols-1 md:grid-cols-4 gap-4",
									children: processSteps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "rounded-2xl border border-border/60 bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3",
												children: i + 1
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-foreground mb-1",
												children: step.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground leading-relaxed",
												children: step.description
											})
										]
									}, i))
								})
							]
						})
					}),
					mergedPriceTable && mergedPriceTable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						"aria-labelledby": "precos-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "precos-heading",
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
									children: [
										"Valores iniciais — ",
										service,
										" em ",
										city
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-muted-foreground mb-8",
									children: "Valores iniciais por item, apenas para orientação. O valor final varia conforme complexidade, deslocamento e materiais, e é confirmado por WhatsApp após o envio de fotos."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-hidden rounded-2xl border border-border/60 bg-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-muted/50 text-sm uppercase tracking-wide text-muted-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3",
													children: "Item / serviço"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3",
													children: "Valor inicial"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3 hidden sm:table-cell",
													children: "Tempo estimado"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "px-4 py-3 hidden md:table-cell",
													children: "Observação"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "text-sm",
											children: mergedPriceTable.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t border-border/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 font-medium text-foreground",
														children: row.item
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 text-primary font-semibold",
														children: startingAt(row.price)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 text-muted-foreground hidden sm:table-cell",
														children: row.duration ?? "—"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-4 py-3 text-muted-foreground hidden md:table-cell",
														children: row.note ?? "—"
													})
												]
											}, i))
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceDisclaimer, { className: "mt-4 justify-center text-center" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground text-center mt-4",
									children: [
										"Valores conforme ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento",
											className: "underline",
											children: "Termos de Orçamento"
										}),
										". Diagnóstico/visita técnica: R$ 99,99 (até 30 min)."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center mt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: `/tabela-de-precos#${serviceSlug}`,
										className: "inline-flex items-center gap-1 text-sm text-primary font-semibold underline underline-offset-4 hover:text-primary/80",
										children: ["Ver tabela completa de preços por serviço", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceStandardBlocks, {
						valorInicial: "R$ 99,99",
						tempoEstimado: "até 30 min",
						incluso: [
							`Diagnóstico técnico de ${service.toLowerCase()} no local ou em bancada`,
							"Teste funcional e checagem de segurança antes da entrega",
							"Mão de obra do escopo aprovado, com garantia de 90 dias",
							"Orçamento por escrito no WhatsApp antes de qualquer execução"
						],
						naoIncluso: [
							"Peças e materiais — cobrados à parte após sua aprovação",
							"Serviços em equipamentos lacrados ou em garantia de fábrica",
							"Obras civis, alvenaria, pintura e acabamento",
							"Retrabalho causado por instalação anterior de terceiros"
						],
						acrescimos: [
							`Deslocamento fora de ${city} conforme distância`,
							"Urgência fora do horário comercial, feriados e finais de semana",
							"Trabalho em altura, espaço confinado ou necessidade de apoio extra"
						],
						observacoes: [
							"Fotos e/ou vídeo do problema são obrigatórios para confirmar o escopo e o valor.",
							"O valor inicial cobre até 30 minutos; tempo adicional é informado antes de continuar.",
							"Agenda sujeita a disponibilidade do dia — confirmamos horário por WhatsApp."
						],
						regraVisita: `Quando o escopo depende de inspeção (rede elétrica antiga, infiltração, parque com vários equipamentos ou dano estrutural), agendamos visita técnica em ${city} e o orçamento personalizado sai por escrito antes de qualquer execução.`,
						agendamentoHref: "#contato",
						id: "escopo"
					}),
					differentials && differentials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/40",
						"aria-labelledby": "diferenciais-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "diferenciais-heading",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: ["Por que escolher a Mestre dos Serviços em ", city]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-4",
								children: differentials.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-border/60 bg-card p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5 text-secondary mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-foreground mb-1",
											children: d.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground leading-relaxed",
											children: d.description
										})
									]
								}, i))
							})]
						})
					}),
					brands && brands.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						"aria-labelledby": "marcas-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "marcas-heading",
								className: "font-display text-xl md:text-2xl font-bold text-center mb-6",
								children: ["Marcas que atendemos em ", city]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: brands.map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-center rounded-full border border-border/60 bg-muted/50 px-3 py-1.5 text-sm text-foreground",
									children: b
								}, i))
							})]
						})
					}),
					testimonials && testimonials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/40",
						"aria-labelledby": "depoimentos-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "depoimentos-heading",
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
									children: [
										"Clientes em ",
										city,
										" recomendam"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-center text-muted-foreground mb-8 flex items-center justify-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-secondary text-secondary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-foreground",
											children: "4,9/5"
										}),
										" em avaliações verificadas"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-3 gap-4",
									children: testimonials.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
										className: "rounded-2xl border border-border/60 bg-card p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex gap-0.5 mb-2",
												"aria-label": `Nota ${t.rating ?? 5} de 5`,
												children: Array.from({ length: t.rating ?? 5 }).map((_, s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-secondary text-secondary" }, s))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
												className: "text-sm text-foreground leading-relaxed",
												children: [
													"\"",
													t.text,
													"\""
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
												className: "mt-3 text-xs text-muted-foreground",
												children: [
													"— ",
													t.name,
													t.neighborhood ? `, ${t.neighborhood}` : ""
												]
											})
										]
									}, i))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-center mb-4",
									children: ["Bairros Atendidos em ", city]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-center text-muted-foreground mb-8",
									children: [
										"Atendemos ",
										service.toLowerCase(),
										" em todos os bairros de ",
										city
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-3 max-w-4xl mx-auto",
									children: neighborhoods.map((neighborhood, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-foreground",
											children: neighborhood
										})]
									}, index))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelatedLocalLinks, {
						service,
						serviceSlug,
						city,
						citySlug,
						neighborhoods
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-background",
						"aria-labelledby": "faq-heading",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "faq-heading",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: [
									"Perguntas frequentes — ",
									service,
									" em ",
									city
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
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
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service,
						city
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4",
									children: [
										"Precisa de ",
										service,
										" em ",
										city,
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
										defaultService: service,
										defaultCity: city,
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
						count: 6
					}),
					extraContent
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var RMC_CITIES = [
	{
		name: "Curitiba",
		slug: "curitiba"
	},
	{
		name: "São José dos Pinhais",
		slug: "sao-jose-dos-pinhais"
	},
	{
		name: "Pinhais",
		slug: "pinhais"
	},
	{
		name: "Colombo",
		slug: "colombo"
	},
	{
		name: "Araucária",
		slug: "araucaria"
	},
	{
		name: "Campo Largo",
		slug: "campo-largo"
	}
];
var RELATED_SERVICES = [
	{
		label: "Eletricista",
		slug: "eletricista"
	},
	{
		label: "Encanador / hidráulica",
		slug: "encanador"
	},
	{
		label: "Marido de aluguel",
		slug: "marido-de-aluguel"
	},
	{
		label: "Montagem de móveis",
		slug: "montagem-moveis"
	},
	{
		label: "Assistência técnica",
		slug: "assistencia-tecnica"
	},
	{
		label: "Informática",
		slug: "informatica"
	},
	{
		label: "Pintor",
		slug: "pintor"
	},
	{
		label: "CFTV / câmeras",
		slug: "cftv"
	}
];
var slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var RelatedLocalLinks = ({ service, serviceSlug, city, citySlug, neighborhoods }) => {
	const otherCities = RMC_CITIES.filter((c) => c.slug !== citySlug);
	const otherServices = RELATED_SERVICES.filter((s) => s.slug !== serviceSlug);
	const topBairros = neighborhoods.slice(0, 12);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-14 bg-background border-t border-border/60",
		"aria-labelledby": "malha-heading",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "malha-heading",
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-2",
					children: [
						"Serviços relacionados em ",
						city,
						" e região"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-muted-foreground mb-8",
					children: "Encontre rapidamente o profissional certo por bairro, cidade ou tipo de serviço."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid md:grid-cols-3 gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-foreground mb-3",
								children: [
									service,
									" nos bairros de ",
									city
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "flex flex-wrap gap-2 text-sm",
								children: topBairros.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${serviceSlug}-${citySlug}#bairro-${slugify(b)}`,
									className: "inline-block rounded-full border border-border/60 bg-muted/40 px-3 py-1 hover:border-primary hover:text-primary",
									children: [
										service,
										" no ",
										b
									]
								}) }, b))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-foreground mb-3",
								children: ["Outros serviços em ", city]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-1 gap-2 text-sm",
								children: otherServices.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${s.slug}-${citySlug}`,
									className: "inline-flex items-center gap-1 text-primary font-medium hover:underline",
									children: [
										s.label,
										" em ",
										city,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })
									]
								}) }, s.slug))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-semibold text-foreground mb-3",
								children: [service, " em cidades vizinhas"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-1 gap-2 text-sm",
								children: otherCities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${serviceSlug}-${c.slug}`,
									className: "inline-flex items-center gap-1 text-primary font-medium hover:underline",
									children: [
										service,
										" em ",
										c.name,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })
									]
								}) }, c.slug))
							})]
						})
					]
				})
			]
		})
	});
};
//#endregion
export { ServiceLocationPageTemplate as t };
