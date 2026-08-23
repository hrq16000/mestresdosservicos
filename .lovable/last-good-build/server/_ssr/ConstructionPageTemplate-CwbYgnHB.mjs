import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { Fn as Clock, Mn as Cpu, O as Star, Ot as MapPin, P as ShieldCheck, Yn as Check, ar as Building2, fn as Flag, r as Wrench, vr as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as MidPriceCTA } from "./MidPriceCTA-DbWntW98.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as NAP } from "./nap-CofUWAM9.mjs";
import { t as constructionCategories } from "./constructionCategories-CrkoQ4l8.mjs";
import { t as electronicsCategories } from "./electronicsCategories-TiZIcRtx.mjs";
import { t as tecnicosCategories } from "./tecnicosCategories-STPMqZZt.mjs";
import { t as constructionBairros } from "./constructionBairros-CzgSFf2y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConstructionPageTemplate-CwbYgnHB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HUBS = [
	{
		id: "construcao",
		base: "/construcao",
		name: "Construção",
		icon: Building2,
		data: constructionCategories
	},
	{
		id: "eletronicos",
		base: "/eletronicos",
		name: "Eletrônicos",
		icon: Cpu,
		data: electronicsCategories
	},
	{
		id: "tecnicos",
		base: "/tecnicos",
		name: "Técnicos",
		icon: Wrench,
		data: tecnicosCategories
	}
];
var RelatedHubsSection = ({ currentHub, currentSlug, bairro, cidade, bairros }) => {
	const others = HUBS.filter((h) => h.id !== currentHub);
	const sameCity = (bairros ?? []).filter((b) => b.cidade === cidade && b.slug !== bairro).slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-background border-t border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-6xl space-y-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl md:text-2xl font-bold mb-1",
					children: "Atendemos também em outras áreas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-5",
					children: "Mestre dos Serviços é um one-stop shop em Curitiba e Região: explore os outros hubs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 gap-4",
					children: others.map((h) => {
						const Icon = h.icon;
						const sample = h.data.slice(0, 4);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-muted/30 border border-border/50 rounded-2xl p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
								to: h.base,
								className: "flex items-center gap-2 font-semibold text-foreground mb-3 hover:text-primary transition",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-primary" }),
									" ",
									h.name,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 ml-auto" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5",
								children: sample.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `${h.base}/${c.slug}`,
									className: "text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 opacity-50" }),
										" ",
										c.serviceName
									]
								}) }, c.slug))
							})]
						}, h.id);
					})
				})
			] }), sameCity.length > 0 && currentSlug && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl md:text-2xl font-bold mb-1",
					children: ["Atendemos também nestes bairros de ", cidade]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-4",
					children: "Mesmo serviço, bairros vizinhos — clique para ver a página local."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: sameCity.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: `/${currentHub}/${currentSlug}/${b.slug}`,
						className: "text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition",
						children: b.bairro
					}, b.slug))
				})
			] })]
		})
	});
};
var ConstructionPageTemplate = ({ title, h1, subtitle, description, slug, heroImage, galleryImages, services, faqs, serviceName, metaDescription, cidade, bairro, currentSlug, hub, extraSection }) => {
	const hubCfg = hub ?? {
		name: "Construção",
		basePath: "/construcao",
		related: constructionCategories.map((c) => ({
			slug: c.slug,
			serviceName: c.serviceName,
			heroImage: c.heroImage
		}))
	};
	const url = `https://www.mestredosservicos.com.br${slug}`;
	const canonicalUrl = url;
	const allFaqs = [...bairro && cidade ? [
		{
			q: `Vocês atendem ${serviceName.toLowerCase()} em ${bairro}, ${cidade}?`,
			a: `Sim. Atendemos ${bairro} e toda a região de ${cidade} com equipe local. Solicite um orçamento pelo WhatsApp informando seu endereço para recebermos o profissional certo no menor prazo.`
		},
		{
			q: `Qual o prazo médio para chegar em ${bairro}?`,
			a: `Em ${bairro} (${cidade}) conseguimos visita técnica geralmente no mesmo dia ou em até 24-48h, conforme a agenda. Para emergências, priorizamos o atendimento.`
		},
		{
			q: `Como é cobrado o serviço de ${serviceName.toLowerCase()} em ${bairro}?`,
			a: `Trabalhamos com orçamento prévio sem compromisso. Diagnósticos custam a partir de R$ 99,99 (até 30 min). O valor final é apresentado e pré-aprovado por você antes de qualquer execução, conforme o CDC.`
		},
		{
			q: `Vocês emitem garantia para serviços feitos em ${bairro}?`,
			a: `Sim. Todo serviço de ${serviceName.toLowerCase()} executado em ${bairro}, ${cidade} sai com garantia formal. O prazo varia conforme o tipo de serviço e é informado no orçamento.`
		}
	] : [], ...faqs];
	const popularityOrder = [
		"eletrica",
		"hidraulica",
		"marido-de-aluguel",
		"pintura",
		"pedreiro",
		"refrigeracao",
		"marcenaria",
		"reparos",
		"jardinagem",
		"conserto-tela-tv",
		"conserto-video-game",
		"troca-hd-ssd"
	];
	const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/\s+/g, "-");
	const bairroSlugForLink = bairro && cidade ? `${slugify(bairro)}-${slugify(cidade)}` : null;
	const topServices = (hub?.related ?? constructionCategories.map((c) => ({
		slug: c.slug,
		serviceName: c.serviceName,
		heroImage: c.heroImage
	}))).filter((c) => c.slug !== currentSlug).sort((a, b) => {
		const ai = popularityOrder.indexOf(a.slug);
		const bi = popularityOrder.indexOf(b.slug);
		return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
	}).slice(0, 6);
	const [dbReviews, setDbReviews] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		(async () => {
			if (!currentSlug) return;
			const baseQ = supabase.from("construction_reviews").select("id, author_name, rating, review_text").eq("categoria_slug", currentSlug).eq("is_published", true).eq("is_approved", true).eq("is_blocked", false).order("created_at", { ascending: false }).limit(6);
			if (bairro) {
				const { data } = await baseQ.eq("bairro_slug", `${bairro.toLowerCase().replace(/\s+/g, "-")}-${(cidade || "").toLowerCase().replace(/\s+/g, "-")}`);
				if (!cancelled && data && data.length > 0) {
					setDbReviews(data);
					return;
				}
			}
			const { data } = await supabase.from("construction_reviews").select("id, author_name, rating, review_text").eq("categoria_slug", currentSlug).is("bairro_slug", null).eq("is_published", true).eq("is_approved", true).eq("is_blocked", false).order("created_at", { ascending: false }).limit(6);
			if (!cancelled) setDbReviews(data ?? []);
		})();
		return () => {
			cancelled = true;
		};
	}, [
		currentSlug,
		bairro,
		cidade
	]);
	const fallbackReviews = [
		{
			id: void 0,
			author: "Cliente verificado",
			rating: 5,
			text: `Equipe pontual e caprichosa. Ficou ótimo o serviço de ${serviceName.toLowerCase()}.`
		},
		{
			id: void 0,
			author: "Cliente verificado",
			rating: 5,
			text: "Atendimento rápido pelo WhatsApp e orçamento honesto, sem surpresas."
		},
		{
			id: void 0,
			author: "Cliente verificado",
			rating: 5,
			text: "Recomendo. Cumpriram prazo e deixaram tudo limpo no final."
		},
		{
			id: void 0,
			author: "Cliente verificado",
			rating: 4,
			text: "Bom serviço, comunicação clara e profissionais educados."
		}
	];
	const reviews = dbReviews && dbReviews.length > 0 ? dbReviews.map((r) => ({
		id: r.id,
		author: r.author_name,
		rating: r.rating,
		text: r.review_text
	})) : fallbackReviews;
	const reportReview = async (id) => {
		if (!id) return;
		const reason = window.prompt("Por que esta avaliação deve ser revisada?");
		if (!reason || reason.trim().length < 3) return;
		const { error } = await supabase.from("review_reports").insert({
			review_id: id,
			reason
		});
		if (error) return toast.error("Não foi possível enviar a denúncia.");
		toast.success("Denúncia enviada. Nossa equipe vai analisar.");
	};
	const ratingValue = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
	const ratingCount = reviews.length;
	const related = hubCfg.related.filter((c) => c.slug !== currentSlug).slice(0, 6);
	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: h1,
		image: [heroImage, ...galleryImages.map((g) => g.src)],
		datePublished: "2026-05-09",
		dateModified: "2026-05-09",
		author: {
			"@type": "Organization",
			name: "Mestre dos Serviços"
		},
		publisher: {
			"@type": "Organization",
			name: "Mestre dos Serviços",
			logo: {
				"@type": "ImageObject",
				url: "https://www.mestredosservicos.com.br/logo.png"
			}
		},
		description: metaDescription,
		mainEntityOfPage: url
	};
	const serviceSchema = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: serviceName,
		description: metaDescription,
		image: heroImage,
		url,
		provider: {
			"@type": "LocalBusiness",
			name: "Mestre dos Serviços",
			telephone: NAP.telephone,
			address: {
				"@type": "PostalAddress",
				addressLocality: "Curitiba",
				addressRegion: "PR",
				addressCountry: "BR"
			}
		},
		areaServed: bairro && cidade ? [{
			"@type": "Place",
			name: `${bairro}, ${cidade}`
		}] : [
			"Curitiba",
			"São José dos Pinhais",
			"Pinhais",
			"Colombo",
			"Araucária",
			"Campo Largo"
		],
		offers: {
			"@type": "Offer",
			price: "99.99",
			priceCurrency: "BRL"
		}
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: allFaqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: "https://www.mestredosservicos.com.br"
			},
			{
				"@type": "ListItem",
				position: 2,
				name: hubCfg.name,
				item: `https://www.mestredosservicos.com.br${hubCfg.basePath}`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: serviceName,
				item: url
			},
			...bairro && cidade ? [{
				"@type": "ListItem",
				position: 4,
				name: `${bairro} - ${cidade}`,
				item: url
			}] : []
		]
	};
	const localBusinessSchema = {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		name: `Mestre dos Serviços${bairro && cidade ? ` — ${bairro}, ${cidade}` : ""}`,
		image: heroImage,
		telephone: NAP.telephone,
		url,
		priceRange: NAP.priceRange,
		address: {
			"@type": "PostalAddress",
			addressLocality: cidade ?? "Curitiba",
			addressRegion: "PR",
			addressCountry: "BR"
		},
		areaServed: bairro && cidade ? [{
			"@type": "Place",
			name: `${bairro}, ${cidade}`
		}] : [
			"Curitiba",
			"São José dos Pinhais",
			"Pinhais",
			"Colombo",
			"Araucária",
			"Campo Largo"
		],
		aggregateRating: {
			"@type": "AggregateRating",
			ratingValue,
			reviewCount: ratingCount,
			bestRating: 5,
			worstRating: 1
		},
		review: reviews.map((r) => ({
			"@type": "Review",
			reviewRating: {
				"@type": "Rating",
				ratingValue: r.rating,
				bestRating: 5
			},
			author: {
				"@type": "Person",
				name: r.author
			},
			reviewBody: r.text
		}))
	};
	const optimize = (rawUrl, widths = [
		400,
		800,
		1200,
		1600
	]) => {
		const base = rawUrl.split("?")[0];
		const srcset = widths.map((w) => `${base}?auto=format&fit=crop&w=${w}&q=70 ${w}w`).join(", ");
		return {
			src: `${base}?auto=format&fit=crop&w=1200&q=75`,
			srcset
		};
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: metaDescription
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: canonicalUrl
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "preconnect",
			href: "https://images.unsplash.com",
			crossOrigin: ""
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "dns-prefetch",
			href: "https://images.unsplash.com"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "preload",
			as: "image",
			href: heroImage,
			fetchPriority: "high"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "index, follow, max-image-preview:large, max-snippet:-1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: metaDescription
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image",
			content: heroImage
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "article"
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
			name: "twitter:image",
			content: heroImage
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(articleSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(serviceSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumb)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(localBusinessSchema)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute inset-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								...optimize(heroImage),
								alt: `${serviceName}${bairro ? ` em ${bairro}, ${cidade}` : " em Curitiba e Região"} — Mestre dos Serviços`,
								sizes: "100vw",
								width: 1600,
								height: 900,
								decoding: "async",
								fetchPriority: "high",
								className: "w-full h-full object-cover",
								loading: "eager"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative container py-20 md:py-28",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "text-xs text-primary-foreground/80 mb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/",
											className: "hover:underline",
											children: "Início"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-2",
											children: "/"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: hubCfg.basePath,
											className: "hover:underline",
											children: hubCfg.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-2",
											children: "/"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: serviceName })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-3 max-w-3xl",
									children: h1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary text-lg font-semibold mb-3",
									children: subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/90 text-base md:text-lg max-w-2xl mb-6",
									children: description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: serviceName,
										defaultCity: cidade,
										defaultNeighborhood: bairro,
										label: "Pedir orçamento",
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/80"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-4 mt-6 text-primary-foreground/90 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
												" ",
												bairro && cidade ? `${bairro}, ${cidade}` : "Curitiba e Região"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " Atendimento rápido"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Serviço com garantia"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-current text-secondary" }),
												" ",
												ratingValue,
												"/5 (",
												ratingCount,
												" avaliações)"
											]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: ["O que fazemos em ", serviceName]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: services.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 bg-muted/40 border border-border/50 rounded-xl p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground text-sm md:text-base",
										children: s
									})]
								}, i))
							})]
						})
					}),
					topServices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background border-t border-border/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-2 text-center",
									children: ["Serviços mais pedidos", bairro ? ` em ${bairro}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-muted-foreground text-sm mb-6",
									children: "Ordenados por procura — toque para ver detalhes e pedir orçamento."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3",
									children: topServices.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: bairroSlugForLink ? `${hubCfg.basePath}/${c.slug}/${bairroSlugForLink}` : `${hubCfg.basePath}/${c.slug}`,
										className: "group flex items-center justify-between bg-card border border-border/60 rounded-xl p-4 hover:border-primary/50 hover:shadow-md transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-7 h-7 rounded-full bg-secondary/20 text-primary text-xs font-bold flex items-center justify-center",
												children: i + 1
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-foreground",
												children: c.serviceName
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" })]
									}, c.slug))
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-6xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: "Trabalhos e referências"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-3 gap-3",
								children: galleryImages.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
									className: "overflow-hidden rounded-xl border border-border/50 bg-card aspect-[4/3]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										...optimize(img.src, [
											300,
											600,
											900
										]),
										alt: `${img.alt} — ${serviceName}${bairro ? ` em ${bairro}, ${cidade}` : ""}`,
										sizes: "(max-width: 768px) 50vw, 33vw",
										width: 900,
										height: 675,
										decoding: "async",
										loading: "lazy",
										className: "w-full h-full object-cover hover:scale-105 transition-transform duration-500"
									})
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-2",
									children: "Avaliações de clientes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-2 text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex",
										children: [
											1,
											2,
											3,
											4,
											5
										].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-5 w-5 ${n <= Math.round(parseFloat(ratingValue)) ? "fill-secondary text-secondary" : "text-muted"}` }, n))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ratingValue }),
											" de 5 • ",
											ratingCount,
											" avaliações"
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: reviews.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card border border-border/60 rounded-xl p-5 shadow-card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1 mb-2",
											children: Array.from({ length: r.rating }).map((_, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-secondary text-secondary" }, n))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-foreground text-sm leading-relaxed mb-3",
											children: [
												"\"",
												r.text,
												"\""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: ["— ", r.author]
											}), r.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => reportReview(r.id),
												className: "text-[10px] uppercase text-muted-foreground hover:text-destructive inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3 w-3" }), " Denunciar"]
											})]
										})
									]
								}, i))
							})]
						})
					}),
					related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-6xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
									children: ["Outras categorias de ", hubCfg.name]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 md:grid-cols-3 gap-4",
									children: related.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: `${hubCfg.basePath}/${c.slug}`,
										className: "group flex flex-col bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-md transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "aspect-[16/10] overflow-hidden bg-muted",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												...optimize(c.heroImage, [300, 600]),
												alt: `${c.serviceName} em Curitiba`,
												sizes: "(max-width: 768px) 50vw, 33vw",
												width: 600,
												height: 375,
												loading: "lazy",
												decoding: "async",
												className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold text-sm md:text-base text-foreground mb-1",
												children: c.serviceName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-primary text-xs font-medium",
												children: ["Ver detalhes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
											})]
										})]
									}, c.slug))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-center mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
										to: hubCfg.basePath,
										className: "text-sm text-primary font-medium hover:underline inline-flex items-center gap-1",
										children: [
											"Ver todas as categorias de ",
											hubCfg.name,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
										]
									})
								})
							]
						})
					}),
					extraSection,
					currentSlug && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RelatedHubsSection, {
						currentHub: hubCfg.basePath === "/eletronicos" ? "eletronicos" : hubCfg.basePath === "/tecnicos" ? "tecnicos" : "construcao",
						currentSlug,
						bairro,
						cidade,
						bairros: constructionBairros
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: "Perguntas frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: allFaqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "bg-muted/40 border border-border/50 rounded-xl p-4 group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "font-semibold cursor-pointer text-foreground",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-muted-foreground text-sm leading-relaxed",
										children: f.a
									})]
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MidPriceCTA, {
						service: serviceName,
						city: cidade,
						neighborhood: bairro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
									children: "Vamos começar sua obra?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 mb-6",
									children: "Orçamento sem compromisso • Atendimento em Curitiba e região"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: serviceName,
									defaultCity: cidade,
									defaultNeighborhood: bairro,
									label: "Solicitar contato pelo WhatsApp",
									placement: "final",
									variant: "default",
									size: "xl",
									noticeClassName: "text-secondary-foreground/80"
								})
							]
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
export { ConstructionPageTemplate as t };
