import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Hn as CircleCheck, P as ShieldCheck, jn as Database, on as Gauge, t as Zap, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TrocaHDSSDConsole-C_efc1RI.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/troca-hd-ssd-videogame`;
var HERO_IMG = "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1600&q=80";
var HERO_IMG_ALT = "Técnico instalando SSD M.2 em videogame para upgrade de armazenamento";
var GALERIA = [
	{
		src: "https://images.unsplash.com/photo-1593344484962-796055d4a3a4?auto=format&fit=crop&w=1200&q=80",
		alt: "SSD SATA 2.5 polegadas pronto para instalação no PS4"
	},
	{
		src: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80",
		alt: "PlayStation 4 aberto para troca do HD interno por SSD"
	},
	{
		src: "https://images.unsplash.com/photo-1624705013725-3754f2bf85ad?auto=format&fit=crop&w=1200&q=80",
		alt: "SSD NVMe M.2 utilizado para expansão de memória do PS5"
	}
];
var COMPATIBILIDADE = [
	{
		console: "PlayStation 4 (Fat / Slim / Pro)",
		tipo: "SSD SATA 2.5\" (até 4 TB)",
		ganho: "Até 60% mais rápido em loadings (GTA V, Spider-Man, Elden Ring)."
	},
	{
		console: "PlayStation 5 / PS5 Slim / PS5 Pro",
		tipo: "SSD NVMe M.2 PCIe 4.0 com dissipador (até 8 TB)",
		ganho: "Expansão oficial homologada pela Sony. Velocidade ≥ 5.500 MB/s."
	},
	{
		console: "Xbox One (Fat / S / X)",
		tipo: "SSD SATA 2.5\" interno ou USB 3.0 externo (até 4 TB)",
		ganho: "Reduz tempo de boot pela metade e elimina pop-in de texturas."
	},
	{
		console: "Xbox Series X / S",
		tipo: "Cartão de expansão Seagate/WD oficial 1–2 TB",
		ganho: "Único formato compatível com jogos Optimized for Series X|S."
	},
	{
		console: "Nintendo Switch / OLED / Lite",
		tipo: "MicroSD UHS-I (até 1 TB) — não há SSD interno",
		ganho: "Permite instalar 5x mais jogos baixados sem travamento."
	}
];
var PASSOS = [
	"Backup completo do HD original (saves, contas, capturas).",
	"Clonagem bit-a-bit dos jogos para o novo SSD (você não baixa nada de novo).",
	"Substituição física com chave Torx adequada e antiestática.",
	"Reinstalação do firmware do console (PS4/PS5/Xbox quando necessário).",
	"Bateria de testes em 4 jogos pesados antes de devolver.",
	"Garantia de 90 dias na mão de obra + garantia do SSD do fabricante."
];
var ERROS_RESOLVIDOS = [
	"‘CE-34878-0’ no PS4 (travamento de aplicativo)",
	"Loadings demorados (mais de 1 minuto para abrir o jogo)",
	"Console emitindo barulho de HD ‘arranhando’",
	"‘Não foi possível iniciar o PS4’ (HD com setores ruins)",
	"Xbox One com erro E101 / E102 ao iniciar",
	"Travamentos aleatórios em jogos online (Fortnite, Warzone, FIFA)"
];
var PRECOS = [
	{
		servico: "Mão de obra: troca + clonagem (PS4 / Xbox One)",
		preco: "A partir de R$ 280,00",
		obs: "Não inclui o SSD. Você pode trazer o seu ou comprarmos pelo melhor preço."
	},
	{
		servico: "SSD SATA 2.5\" 1 TB (Kingston / Crucial / WD)",
		preco: "R$ 380 – R$ 480",
		obs: "Marca e velocidade conforme estoque do dia."
	},
	{
		servico: "SSD NVMe M.2 PCIe 4.0 1 TB com dissipador (PS5)",
		preco: "R$ 650 – R$ 950",
		obs: "Modelos homologados Sony (WD Black SN850, Samsung 980 Pro, etc.)."
	},
	{
		servico: "Cartão de expansão Xbox Series X|S 1 TB",
		preco: "R$ 1.200 – R$ 1.600",
		obs: "Único formato compatível com a geração Series. Lacrado, com NF."
	},
	{
		servico: "MicroSD 256 GB / 512 GB / 1 TB (Switch)",
		preco: "R$ 110 – R$ 480",
		obs: "SanDisk / Samsung Evo Plus, originais com garantia de 5 anos."
	}
];
var FAQ = [
	{
		q: "Vou perder meus jogos e saves trocando o HD pelo SSD?",
		a: "Não. Fazemos a clonagem bit-a-bit do seu HD para o novo SSD. Você liga o console e tudo está exatamente como antes — saves, contas PSN/Xbox Live, capturas e jogos instalados."
	},
	{
		q: "Quanto tempo demora a troca do HD pelo SSD?",
		a: "O serviço completo (backup, clonagem, instalação, testes) leva de 1 a 3 dias úteis. Em casos com HD muito danificado pode levar até 7 dias úteis para recuperar todos os arquivos."
	},
	{
		q: "Trocar o HD por SSD perde a garantia da Sony / Microsoft?",
		a: "No PS4, PS5 e Xbox One a substituição do armazenamento é prevista pelo fabricante (não rompe lacre crítico). No Xbox Series X|S a expansão é feita pelo slot oficial — sem qualquer impacto na garantia."
	},
	{
		q: "Qual SSD vocês recomendam para o PS4?",
		a: "Kingston A400, Crucial BX500 ou WD Green de 480 GB a 2 TB — equilíbrio entre preço, durabilidade e velocidade. Para quem joga muito online recomendamos o WD Blue 3D NAND ou Samsung 870 EVO."
	},
	{
		q: "E para o PS5? Qualquer SSD M.2 serve?",
		a: "Não. Tem que ser NVMe PCIe 4.0, com dissipador, velocidade mínima de leitura de 5.500 MB/s. Modelos validados pela Sony: WD Black SN850, Samsung 980 Pro, Seagate FireCuda 530, Corsair MP600 Pro LPX."
	},
	{
		q: "Vocês fazem em domicílio?",
		a: "Em alguns casos sim, em Curitiba. O ideal é a coleta em casa (R$ 90 com diagnóstico) e devolução com tudo testado em bancada — fica mais seguro e mais rápido."
	},
	{
		q: "E se o SSD apresentar defeito depois?",
		a: "Os SSDs vendidos por nós têm garantia direta do fabricante (3 a 5 anos). Nossa mão de obra tem 90 dias de garantia, conforme o CDC."
	},
	{
		q: "Quanto tempo a mais um HD mecânico dura comparado a um SSD?",
		a: "É o contrário: o SSD dura mais. HDs mecânicos de console têm vida útil estimada de 3 a 5 anos sob uso de gamer; SSDs SATA modernos chegam facilmente a 8–10 anos com a mesma carga, e ainda são mais resistentes a quedas e vibrações."
	},
	{
		q: "O SSD esquenta mais e prejudica o console?",
		a: "Não. SSDs SATA dissipam menos calor que HDs mecânicos. No PS5, o SSD M.2 NVMe exige um dissipador (heatsink) — sempre instalamos modelos compatíveis homologados pela Sony para manter a temperatura segura."
	},
	{
		q: "Tem algum jogo que NÃO ganha velocidade com SSD?",
		a: "Praticamente todos ganham, mas títulos com streaming pesado de assets (Spider-Man, Ratchet & Clank, GTA V, Elden Ring, Forza Horizon) sentem o ganho mais forte. Jogos antigos ou indies podem mostrar pouca diferença visível."
	},
	{
		q: "Posso usar SSD externo via USB no PS4 e Xbox One?",
		a: "Pode, e é a opção mais barata: ganho real entre 30% e 45%. O ganho máximo (até 60%) só sai com SSD interno SATA. Para Xbox Series X|S é obrigatório o cartão de expansão oficial."
	}
];
var COMPARATIVO = [
	{
		metric: "Tempo médio de carregamento (PS4)",
		hd: "55 s – 110 s",
		ssd: "20 s – 40 s"
	},
	{
		metric: "Boot do console",
		hd: "30 s – 45 s",
		ssd: "12 s – 18 s"
	},
	{
		metric: "Instalação de jogo de 50 GB",
		hd: "18 – 25 min",
		ssd: "10 – 15 min"
	},
	{
		metric: "Travamentos / engasgos",
		hd: "Frequentes em mundos abertos",
		ssd: "Raros ou inexistentes"
	},
	{
		metric: "Resistência a quedas/vibração",
		hd: "Baixa (tem disco e cabeça móvel)",
		ssd: "Alta (sem partes móveis)"
	},
	{
		metric: "Ruído",
		hd: "Audível (clique e zumbido)",
		ssd: "Silencioso"
	},
	{
		metric: "Vida útil estimada",
		hd: "3 – 5 anos sob uso pesado",
		ssd: "8 – 10 anos sob uso pesado"
	},
	{
		metric: "Consumo de energia",
		hd: "≈ 6 W",
		ssd: "≈ 2 W"
	}
];
var breadcrumb = {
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
			name: "Troca de HD por SSD",
			item: URL
		}
	]
};
var service = {
	"@context": "https://schema.org",
	"@type": "Service",
	name: "Troca de HD por SSD em Videogames (PS4, PS5, Xbox)",
	serviceType: "Upgrade de armazenamento de console",
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		telephone: "+5541997452053",
		image: HERO_IMG,
		address: {
			"@type": "PostalAddress",
			addressLocality: "Curitiba",
			addressRegion: "PR",
			addressCountry: "BR"
		}
	},
	areaServed: [
		"Curitiba",
		"São José dos Pinhais",
		"Pinhais",
		"Colombo",
		"Araucária",
		"Campo Largo"
	],
	offers: {
		"@type": "Offer",
		priceCurrency: "BRL",
		price: "280.00",
		description: "Mão de obra de troca + clonagem do HD para SSD a partir de R$ 280,00. SSD orçado separadamente."
	}
};
var faqSchema = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQ.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
};
var articleSchema = {
	"@context": "https://schema.org",
	"@type": "Article",
	headline: "Troca de HD por SSD no PS4, PS5 e Xbox: ganhe até 60% de velocidade sem perder seus jogos",
	description: "Guia completo de upgrade de armazenamento para PlayStation e Xbox: compatibilidade, preços, ganho real de desempenho e como fazer a clonagem sem perder saves e contas.",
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
var wppUrl = `https://wa.me/5541997452053?text=${encodeURIComponent("Olá! Quero trocar o HD do meu videogame por SSD. Modelo do console e capacidade desejada:")}`;
var TrocaHDSSDConsole = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Troca de HD por SSD no PS4, PS5 e Xbox em Curitiba | Sem perder jogos" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Upgrade de HD para SSD em PlayStation e Xbox em Curitiba. Clonagem completa (não perde saves), até 60% mais rápido em loadings. Mão de obra a partir de R$ 280 + SSD."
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
				content: "Troca de HD por SSD no PS4, PS5 e Xbox — guia completo"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				property: "og:description",
				content: "Compatibilidade, preços, ganho real de desempenho e clonagem sem perder seus jogos. Curitiba e região."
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
				children: JSON.stringify(service)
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
				children: JSON.stringify(articleSchema)
			})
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
							alt: HERO_IMG_ALT,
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium",
										children: "Upgrade SSD para PS4, PS5 e Xbox"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: "Troque o HD do seu videogame por SSD — até 60% mais rápido"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/90 text-lg mb-6 max-w-2xl mx-auto",
									children: [
										"Loadings curtíssimos, fim dos travamentos e sem perder nada. Fazemos a clonagem completa do seu HD em Curitiba e região. Mão de obra a partir de",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-secondary",
											children: "R$ 280"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-col sm:flex-row gap-3 justify-center items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Upgrade SSD videogame",
										label: "Pedir orçamento no WhatsApp",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Até 60% mais rápido"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Loadings de minutos viram segundos em jogos pesados."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Clonagem total"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Não perde saves, contas PSN/Xbox Live nem jogos baixados."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card p-5 rounded-xl border text-center card-lift",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-8 w-8 text-secondary mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold mb-1",
											children: "Garantia de 90 dias"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Mão de obra (CDC) + garantia de fábrica do SSD (3 a 5 anos)."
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
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6",
								children: "Como é o serviço — fotos reais"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-3",
								children: GALERIA.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
									className: "rounded-xl overflow-hidden border bg-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: g.src,
										alt: g.alt,
										width: 1200,
										height: 900,
										loading: "lazy",
										decoding: "async",
										className: "w-full aspect-[4/3] object-cover"
									})
								}, g.src))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "Fotografias profissionais — não utilizamos imagens geradas por IA."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Qual SSD serve para o seu console?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6 text-sm",
								children: "Tabela rápida de compatibilidade. Use como guia, mas confirme com a gente antes de comprar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl border overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Console"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Tipo de SSD"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3 hidden md:table-cell",
												children: "Ganho real"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: COMPATIBILIDADE.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-medium",
												children: c.console
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-secondary font-semibold",
												children: c.tipo
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-muted-foreground hidden md:table-cell",
												children: c.ganho
											})
										]
									}, c.console)) })]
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "HD mecânico × SSD: ganhos reais comparados"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6 text-sm",
								children: "Números medidos em bancada com PS4 Slim e Xbox One S — variam por jogo, mas a tendência é consistente em todos os modelos compatíveis."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl border overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Métrica"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "HD mecânico (original)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "SSD (após upgrade)"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: COMPARATIVO.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-medium",
												children: c.metric
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-muted-foreground",
												children: c.hd
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-secondary font-semibold",
												children: c.ssd
											})
										]
									}, c.metric)) })]
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Erros que o upgrade para SSD resolve"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6 text-sm",
								children: "Se você já passou por algum destes, o problema quase sempre é o HD original (mecânico) chegando ao fim de vida útil:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-2",
								children: ERROS_RESOLVIDOS.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2 p-3 bg-muted/40 rounded-lg border text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e })]
								}, e))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Como fazemos o upgrade — passo a passo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "space-y-3",
							children: PASSOS.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3 p-4 bg-card border rounded-xl card-lift",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-sm shrink-0",
									children: i + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm md:text-base",
									children: p
								})]
							}, p))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-2",
								children: "Preços do upgrade SSD"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mb-6 text-sm",
								children: "Mão de obra + opções de SSD com garantia de fábrica. Nunca trocamos peça sem sua aprovação por escrito."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card rounded-xl border overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/60",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Item"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3",
												children: "Valor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "text-left p-3 hidden md:table-cell",
												children: "Observação"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: PRECOS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-medium",
												children: p.servico
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-secondary font-semibold whitespace-nowrap",
												children: p.preco
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 text-muted-foreground hidden md:table-cell",
												children: p.obs
											})
										]
									}, p.servico)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-start gap-2 text-xs bg-secondary/10 border border-secondary/30 rounded-lg p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-secondary shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-foreground/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Transparência total:" }),
										" você pode trazer o seu próprio SSD se preferir — só pagamos a mão de obra. Garantia da nossa instalação: 90 dias (CDC). Veja os",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
											to: "/termos-orcamento-pre-aprovado",
											className: "underline font-medium",
											children: "Termos completos"
										}),
										"."
									]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-12 bg-muted/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold mb-6",
							children: "Perguntas frequentes — Troca de HD por SSD"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: FAQ.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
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
					className: "py-12 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
								children: "Pronto para acelerar seu PS4, PS5 ou Xbox?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-5 max-w-xl mx-auto",
								children: "Diga o modelo do seu console que respondemos com o SSD ideal e o orçamento na hora."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: wppUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "default",
									size: "xl",
									className: "cta-shine gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Pedir orçamento agora"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/conserto-video-game",
									className: "text-secondary-foreground/80 underline text-sm",
									children: "← Voltar para Conserto de Videogame"
								})
							})
						]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
	] });
};
//#endregion
export { TrocaHDSSDConsole as t };
