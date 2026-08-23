import { a as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { t as Button } from "./_ssr/button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, Ot as MapPin, b as Truck, r as Wrench, sn as Gamepad2, t as Zap } from "./_libs/lucide-react.mjs";
import { r as Header } from "./_ssr/Header-BjthitoM.mjs";
import { t as Footer } from "./_ssr/Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./_ssr/WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "./_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./_ssr/PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as NotFound } from "./_ssr/NotFound-DrIU-AIZ.mjs";
import { t as VideoGameQuizDialog } from "./_ssr/VideoGameQuizDialog-BYDUeWft.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_bairroSlug-CK4qbhFt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var videogameBairros = [
	{
		slug: "batel-curitiba",
		bairro: "Batel",
		cidade: "Curitiba",
		vibe: "região central com muitos prédios — coleta agendada por interfone."
	},
	{
		slug: "agua-verde-curitiba",
		bairro: "Água Verde",
		cidade: "Curitiba",
		vibe: "bairro residencial com alta demanda por upgrade SSD em PS4 e Xbox."
	},
	{
		slug: "centro-curitiba",
		bairro: "Centro",
		cidade: "Curitiba",
		vibe: "atendimento rápido para escritórios e moradores do Centro."
	},
	{
		slug: "portao-curitiba",
		bairro: "Portão",
		cidade: "Curitiba",
		vibe: "famílias e gamers do Portão com PS5, Xbox Series e Switch."
	},
	{
		slug: "boqueirao-curitiba",
		bairro: "Boqueirão",
		cidade: "Curitiba",
		vibe: "muitos atendimentos de RROD em Xbox 360 e BLOD em PS4."
	},
	{
		slug: "santa-felicidade-curitiba",
		bairro: "Santa Felicidade",
		cidade: "Curitiba",
		vibe: "atendimento residencial com coleta em domicílio."
	},
	{
		slug: "xaxim-curitiba",
		bairro: "Xaxim",
		cidade: "Curitiba",
		vibe: "alta procura por troca de leitor de PS4 e Switch."
	},
	{
		slug: "cajuru-curitiba",
		bairro: "Cajuru",
		cidade: "Curitiba",
		vibe: "atendemos Cajuru e adjacências com coleta no mesmo dia."
	},
	{
		slug: "boa-vista-curitiba",
		bairro: "Boa Vista",
		cidade: "Curitiba",
		vibe: "manutenção preventiva e troca de pasta térmica para gamers da Boa Vista."
	},
	{
		slug: "bacacheri-curitiba",
		bairro: "Bacacheri",
		cidade: "Curitiba",
		vibe: "muitos pedidos de upgrade SSD para PS5 no Bacacheri."
	},
	{
		slug: "bigorrilho-curitiba",
		bairro: "Bigorrilho",
		cidade: "Curitiba",
		vibe: "coleta em prédios e cobertura para PS5 e Switch OLED."
	},
	{
		slug: "pinheirinho-curitiba",
		bairro: "Pinheirinho",
		cidade: "Curitiba",
		vibe: "consertos de Xbox One e PS4 no Pinheirinho com agilidade."
	},
	{
		slug: "centro-sao-jose-dos-pinhais",
		bairro: "Centro",
		cidade: "São José dos Pinhais",
		vibe: "atendimento rápido no centro de São José dos Pinhais."
	},
	{
		slug: "afonso-pena-sao-jose-dos-pinhais",
		bairro: "Afonso Pena",
		cidade: "São José dos Pinhais",
		vibe: "ampla cobertura para gamers do Afonso Pena."
	},
	{
		slug: "guatupe-sao-jose-dos-pinhais",
		bairro: "Guatupê",
		cidade: "São José dos Pinhais",
		vibe: "coleta em domicílio no Guatupê e bairros vizinhos."
	},
	{
		slug: "cidade-jardim-sao-jose-dos-pinhais",
		bairro: "Cidade Jardim",
		cidade: "São José dos Pinhais",
		vibe: "consertos de PS5, Xbox Series e Switch na Cidade Jardim."
	},
	{
		slug: "boqueirao-sao-jose-dos-pinhais",
		bairro: "Boqueirão",
		cidade: "São José dos Pinhais",
		vibe: "alta demanda por upgrade SSD no Boqueirão de SJP."
	},
	{
		slug: "cruzeiro-sao-jose-dos-pinhais",
		bairro: "Cruzeiro",
		cidade: "São José dos Pinhais",
		vibe: "atendemos o Cruzeiro com diagnóstico no mesmo dia."
	}
];
var SITE = "https://www.mestredosservicos.com.br";
var HERO_IMG = "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1600&q=80";
var ConsertoVideoGameBairro = () => {
	const { bairroSlug } = useParams();
	const b = videogameBairros.find((x) => x.slug === bairroSlug);
	const [quizOpen, setQuizOpen] = (0, import_react.useState)(false);
	if (!b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const URL = `${SITE}/conserto-video-game/${b.slug}`;
	const title = `Conserto de Videogame ${b.bairro}, ${b.cidade} | PS5, PS4, Xbox, Switch`;
	const desc = `Assistência técnica de videogame no ${b.bairro}, ${b.cidade}. Coleta em domicílio, diagnóstico R$ 90, reparo a partir de R$ 300. PS5, PS4, Xbox e Nintendo Switch.`;
	const ctxLabel = `Conserto de videogame no ${b.bairro}, ${b.cidade}`;
	const GALERIA = [
		{
			src: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=1200&q=80",
			alt: `Console PlayStation aberto na bancada para reparo no ${b.bairro}, ${b.cidade}`
		},
		{
			src: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=80",
			alt: `Xbox em assistência técnica especializada — atendimento no ${b.bairro}`
		},
		{
			src: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=80",
			alt: `Nintendo Switch em diagnóstico de joy-con drift — coleta no ${b.bairro}`
		}
	];
	const FAQ_BAIRRO = [
		{
			q: `Vocês atendem o bairro ${b.bairro} em ${b.cidade}?`,
			a: `Sim. Fazemos coleta em domicílio no ${b.bairro} e bairros vizinhos de ${b.cidade}, normalmente em até 30 minutos para casos urgentes dentro do nosso raio de cobertura.`
		},
		{
			q: `Quanto custa o conserto de videogame no ${b.bairro}?`,
			a: `Coleta + diagnóstico + orçamento custa R$ 99,99 (sem compromisso). O reparo mínimo pré-aprovado começa em R$ 299,99 de mão de obra. Peças (leitor, HDMI, fonte, SSD) são orçadas à parte e só compradas após sua aprovação por escrito.`
		},
		{
			q: `Em quanto tempo vocês chegam no ${b.bairro}?`,
			a: `Para casos urgentes dentro do raio de cobertura no ${b.bairro}, conseguimos chegar em até 30 minutos em horário comercial. Para coletas agendadas, marcamos no horário que for melhor para você.`
		},
		{
			q: `Vocês atendem PS5 e Xbox Series X|S no ${b.bairro}?`,
			a: `Sim, atendemos toda a linha atual (PS5, PS5 Slim, Xbox Series X/S, Switch OLED) e retro (PS3, Xbox 360, Wii). Bancada equipada com estação BGA, microscópio e câmera térmica.`
		},
		{
			q: `Tem garantia no serviço?`,
			a: `Sim. 90 dias de garantia em mão de obra (CDC) e a garantia da peça conforme o fornecedor. Tudo registrado por escrito no WhatsApp.`
		}
	];
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Início",
				item: SITE
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Conserto de Videogame",
				item: `${SITE}/conserto-video-game`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: `${b.bairro}, ${b.cidade}`,
				item: URL
			}
		]
	};
	const localBusiness = {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		name: `Mestre dos Serviços — Conserto de Videogame ${b.bairro}`,
		image: HERO_IMG,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: b.cidade,
			addressRegion: "PR",
			addressCountry: "BR"
		},
		areaServed: [b.bairro, b.cidade],
		url: URL
	};
	const article = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: `Conserto de Videogame no ${b.bairro}, ${b.cidade}`,
		description: desc,
		image: [HERO_IMG, ...GALERIA.map((g) => g.src)],
		datePublished: "2026-05-10T08:00:00-03:00",
		dateModified: "2026-05-10T08:00:00-03:00",
		author: {
			"@type": "Organization",
			name: "Mestre dos Serviços"
		},
		publisher: {
			"@type": "Organization",
			name: "Mestre dos Serviços",
			logo: {
				"@type": "ImageObject",
				url: `${SITE}/favicon.ico`
			}
		},
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": URL
		}
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQ_BAIRRO.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	const imageObjects = [{
		src: HERO_IMG,
		alt: `Conserto de videogame em ${b.bairro}, ${b.cidade} — bancada profissional`
	}, ...GALERIA].map((g, i) => ({
		"@context": "https://schema.org",
		"@type": "ImageObject",
		contentUrl: g.src,
		url: g.src,
		caption: g.alt,
		representativeOfPage: i === 0,
		width: 1600,
		height: 1066,
		license: "https://unsplash.com/license",
		acquireLicensePage: "https://unsplash.com/license",
		creditText: "Unsplash photographers (royalty-free)",
		copyrightNotice: "Unsplash License"
	}));
	const wppUrl = `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Preciso de orçamento para conserto de videogame no ${b.bairro}, ${b.cidade}. Modelo e defeito:`)}`;
	const wpp30min = `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! É urgente, preciso de atendimento de conserto de videogame em até 30 minutos no ${b.bairro}, ${b.cidade}. Console e defeito:`)}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: desc
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:type",
				content: "article"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:title",
				content: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: desc
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:url",
				content: URL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image",
				content: HERO_IMG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image:width",
				content: "1200"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:image:height",
				content: "800"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "twitter:card",
				content: "summary_large_image"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "twitter:image",
				content: HERO_IMG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "index,follow,max-image-preview:large"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "preload",
				as: "image",
				href: HERO_IMG,
				fetchPriority: "high"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(breadcrumb)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(localBusiness)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(article)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(faqSchema)
			}),
			imageObjects.map((io, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				children: JSON.stringify(io)
			}, `io-${i}`))
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main-content",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative bg-hero overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: HERO_IMG,
							alt: `Conserto de videogame em ${b.bairro}, ${b.cidade}`,
							width: 1600,
							height: 900,
							loading: "eager",
							fetchPriority: "high",
							decoding: "async",
							className: "absolute inset-0 w-full h-full object-cover opacity-30"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl text-center relative py-16 md:py-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-secondary mb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
										" ",
										b.bairro,
										" • ",
										b.cidade
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: [
										"Conserto de Videogame no ",
										b.bairro,
										", ",
										b.cidade
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/90 text-lg mb-2 max-w-2xl mx-auto",
									children: b.vibe
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 text-base mb-6 max-w-2xl mx-auto",
									children: [
										"Coleta em domicílio, diagnóstico transparente por ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-secondary",
											children: "R$ 90"
										}),
										" e reparo a partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-secondary",
											children: "R$ 300"
										}),
										". PS5, PS4, PS3, Xbox Series, Xbox One, Xbox 360 e Nintendo Switch."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-3 justify-center items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										onClick: () => setQuizOpen(true),
										className: "cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-5 w-5" }), " Quiz rápido (3 passos)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: wppUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "lg",
											className: "cta-shine gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " WhatsApp direto"]
										})
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-5xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-semibold mb-1",
											children: ["Coleta no ", b.bairro]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm text-muted-foreground",
											children: [
												"Vamos até você no ",
												b.bairro,
												", ",
												b.cidade,
												". Diagnóstico em até 24h."
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Reparo a partir de R$ 300"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Mínimo pré-aprovado de mão de obra."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Prazo: 15 a 60 dias úteis"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Conforme disponibilidade da peça."
										})
									]
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl prose prose-sm md:prose-base max-w-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3",
								children: ["Por que escolher o Mestre dos Serviços no ", b.bairro]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Atuamos com bancada equipada (estação BGA, microscópio, câmera térmica) e atendemos o ",
								b.bairro,
								" e bairros vizinhos de ",
								b.cidade,
								" com coleta em domicílio. Você não precisa sair de casa nem ficar sem console por semanas: damos prazo real após o diagnóstico e só compramos peça depois da sua aprovação por escrito no WhatsApp."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xl font-semibold mt-6 mb-2",
								children: ["Serviços mais pedidos no ", b.bairro]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Limpeza profunda + pasta térmica em PS4, PS5 e Xbox" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Troca de leitor blu-ray (PS4, PS5, Xbox One)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Reparo de HDMI / IC HDMI queimado por surto" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Reflow / reballing GPU para PS3 (YLOD) e Xbox 360 (RROD)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Troca de analógico com drift (Switch / Dualsense)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Upgrade ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/troca-hd-ssd-videogame",
									children: "HD por SSD com clonagem"
								})] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold mt-6 mb-2",
								children: "Como pedir orçamento"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Use o ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "quiz de 3 passos" }),
									" (modelo, defeito, prazo) — leva 30 segundos."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A mensagem chega no WhatsApp já preenchida — você só revisa e envia." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Combinamos a coleta no ",
									b.bairro,
									" no horário que for melhor para você."
								] })
							] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 bg-secondary/10 border-y",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "container max-w-4xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col md:flex-row items-center gap-4 text-center md:text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-secondary/30 p-4 rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-10 w-10 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-xl md:text-2xl font-bold mb-1",
										children: ["Atendimento em até 30 minutos no ", b.bairro]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-muted-foreground text-sm md:text-base",
										children: [
											"Para casos urgentes em horário comercial, dentro do nosso raio de cobertura no",
											" ",
											b.bairro,
											", ",
											b.cidade,
											", conseguimos chegar em até 30 minutos. Mande seu modelo de console e o defeito que combinamos imediatamente."
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: wpp30min,
									target: "_blank",
									rel: "noopener noreferrer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										className: "cta-shine gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Pedir agora"]
									})
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Bancada e atendimento — fotos reais"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-6",
								children: "Imagens fotográficas profissionais (Unsplash License). Não utilizamos imagens geradas por IA."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-3",
								children: GALERIA.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
									className: "rounded-xl overflow-hidden border bg-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: g.src,
										alt: g.alt,
										width: 1200,
										height: 900,
										loading: "lazy",
										decoding: "async",
										className: "w-full aspect-[4/3] object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
										className: "text-xs text-muted-foreground p-2",
										children: g.alt
									})]
								}, g.src))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: ["Perguntas frequentes — ", b.bairro]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: FAQ_BAIRRO.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "border rounded-xl p-4 bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "font-semibold cursor-pointer",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-muted-foreground text-sm",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-3",
								children: "Bairros e cidades atendidos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-4",
								children: "Cobertura completa em Curitiba e São José dos Pinhais. Confira a lista:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2 justify-center",
								children: videogameBairros.filter((x) => x.slug !== b.slug).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/conserto-video-game/${x.slug}`,
									className: "px-3 py-1.5 bg-card hover:bg-secondary/30 transition-colors rounded-full text-sm border",
									children: [
										"📍 ",
										x.bairro,
										" — ",
										x.cidade
									]
								}, x.slug))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: [
									"Console parou no ",
									b.bairro,
									"? A gente busca."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-5",
								children: "Diagnóstico em até 24h após a coleta. Orçamento sem compromisso por R$ 99,99."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "default",
								size: "xl",
								onClick: () => setQuizOpen(true),
								className: "cta-shine gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "h-5 w-5" }), " Iniciar quiz rápido"]
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoGameQuizDialog, {
			open: quizOpen,
			onOpenChange: setQuizOpen,
			contextLabel: ctxLabel
		})
	] });
};
var SplitComponent = ConsertoVideoGameBairro;
//#endregion
export { SplitComponent as component };
