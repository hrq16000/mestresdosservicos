import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Hn as CircleCheck, N as Shield, hr as Award, vr as ArrowRight, w as Thermometer, zn as CircleX } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as Card } from "./card-C1lk71_d.mjs";
import { i as AccordionTrigger, n as AccordionContent, r as AccordionItem, t as Accordion } from "./accordion-DTbIrDBg.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pasta-termica-OP51SaIk.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/pasta-termica`;
var COVER = `${SITE}/blog/pasta-termica-aplicacao.jpg`;
var COMPARISON = [
	{
		tipo: "Genérica seringa branca",
		k: "0,8 W/mK",
		dura: "2 a 4 meses",
		preco: "R$ 5 a 12",
		bad: true
	},
	{
		tipo: "Implastec / Carbono",
		k: "1,5 W/mK",
		dura: "6 a 12 meses",
		preco: "R$ 15 a 25",
		bad: true
	},
	{
		tipo: "Arctic MX-4 / MX-6",
		k: "8,5 W/mK",
		dura: "6 a 8 anos",
		preco: "R$ 50 a 90"
	},
	{
		tipo: "Thermal Grizzly Kryonaut",
		k: "12,5 W/mK",
		dura: "4 a 6 anos",
		preco: "R$ 120 a 180"
	},
	{
		tipo: "IC Diamond 24K (ouro/diamante)",
		k: "11 W/mK",
		dura: "10+ anos",
		preco: "R$ 180 a 250",
		premium: true
	},
	{
		tipo: "Metal líquido (gálio)",
		k: "70+ W/mK",
		dura: "5 a 8 anos",
		preco: "R$ 200 a 350",
		premium: true
	}
];
var FAQ = [
	{
		q: "Pasta térmica de ouro existe mesmo ou é só marketing?",
		a: "Existe e tem base científica. Marcas como IC Diamond e Coollaboratory adicionam micropartículas de ouro porque o ouro não oxida — mantendo a condutividade térmica estável por mais de 10 anos."
	},
	{
		q: "Vale pagar R$ 200 numa pasta se a barata custa R$ 10?",
		a: "Sim. Pasta barata exige troca 3 a 4 vezes por ano (R$ 100 + mão de obra cada vez) e seu PC fica 10 a 16°C mais quente. Em 5 anos, a premium sai mais barata e protege os componentes."
	},
	{
		q: "Quanto tempo dura a aplicação no meu PC ou notebook?",
		a: "PC desktop: 60 a 90 minutos. Notebook gamer (com troca de thermal pads): 2 a 3 horas. Console PS5/Xbox: 1h30. Tudo com teste de temperatura antes/depois."
	},
	{
		q: "Atendem em domicílio em Curitiba e SJP?",
		a: "Sim, em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo. Visita técnica a partir de R$ 99,99 (até 30 minutos) ou retira/entrega."
	},
	{
		q: "Vocês dão garantia?",
		a: "Sim. 90 dias de garantia escrita conforme o Código de Defesa do Consumidor, com relatório fotográfico antes/depois e teste de temperatura."
	}
];
var PastaTermica = () => {
	const articleSchema = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: "Pasta térmica de ouro e prata vs barata: qual dura mais e qual entregamos em Curitiba",
		description: "Comparativo técnico de pasta térmica premium (prata coloidal, ouro, diamante) vs pasta genérica. Tabela de condutividade, durabilidade real e preços. Aplicação profissional em Curitiba.",
		image: [COVER],
		datePublished: "2026-05-10",
		dateModified: "2026-05-10",
		author: {
			"@type": "Organization",
			name: "Mestre dos Serviços",
			url: SITE
		},
		publisher: {
			"@type": "Organization",
			name: "Mestre dos Serviços",
			logo: {
				"@type": "ImageObject",
				url: `${SITE}/logo.jpg`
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
		mainEntity: FAQ.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	const serviceSchema = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "Troca de pasta térmica premium em Curitiba",
		serviceType: "Computer maintenance",
		provider: {
			"@type": "LocalBusiness",
			name: "Mestre dos Serviços",
			telephone: "+5541997452053",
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
			price: "99.99",
			priceCurrency: "BRL"
		}
	};
	const title = "Pasta térmica de ouro e prata vs barata em Curitiba: qual dura 10 anos e qual nem 3 meses";
	const description = "Pasta térmica premium à base de prata e partículas de ouro pode passar de 10 anos. A genérica vira pasta de dente em 90 dias. Tabela técnica + aplicação profissional em Curitiba.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: description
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
			property: "og:url",
			content: URL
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
			property: "og:image",
			content: COVER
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
			name: "twitter:title",
			content: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:description",
			content: description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:image",
			content: COVER
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(articleSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(serviceSchema)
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
						className: "bg-hero py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4",
										children: "Informática · Curitiba"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4 leading-tight",
										children: [
											"Pasta térmica de ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-secondary",
												children: "ouro e prata"
											}),
											" vs pasta barata"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-primary-foreground/80 text-lg mb-6",
										children: [
											"Uma gota de pasta premium com prata coloidal e partículas micronizadas de ouro pode passar de",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-secondary",
												children: " 10 anos"
											}),
											". A genérica vira pasta de dente em 90 dias e seu PC perde até ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-secondary",
												children: "40% de desempenho"
											}),
											" por throttling."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
											defaultService: "Troca de pasta térmica premium",
											defaultCity: "Curitiba",
											label: "Orçamento de pasta térmica",
											variant: "hero",
											size: "lg",
											noticeClassName: "text-primary-foreground/70"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
											to: "/agendar-diagnostico",
											className: "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-colors text-sm font-semibold",
											children: ["Agendar diagnóstico (R$ 90)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
										})]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
									className: "rounded-2xl overflow-hidden shadow-2xl border border-primary-foreground/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/blog/pasta-termica-aplicacao.jpg",
										alt: "Aplicação correta de pasta térmica premium sobre processador",
										width: 1200,
										height: 800,
										loading: "eager",
										className: "w-full h-full object-cover"
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-background border-b border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto",
							children: [
								{
									icon: Thermometer,
									big: "16°C",
									txt: "queda só trocando a pasta"
								},
								{
									icon: Clock,
									big: "10+ anos",
									txt: "de durabilidade (premium)"
								},
								{
									icon: Award,
									big: "12,5 W/mK",
									txt: "condutividade Kryonaut"
								},
								{
									icon: Shield,
									big: "90 dias",
									txt: "garantia escrita CDC"
								}
							].map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-4 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(i.icon, { className: "h-6 w-6 mx-auto text-secondary mb-2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-2xl font-bold text-primary",
										children: i.big
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs text-muted-foreground mt-1",
										children: i.txt
									})
								]
							}, idx))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8",
								children: "Pasta premium vs pasta barata — lado a lado"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid md:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-6 border-2 border-destructive/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-6 w-6 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-bold",
											children: "Pasta barata (genérica)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Silicone leve evapora em 90 dias" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Vira pó branco rachado (efeito \"pasta de dente\")" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Condutividade ≈ 0,8 W/mK" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• PC sobe 10 a 16°C, perde 30 a 40% FPS" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Troca 3 a 4 vezes por ano" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
									className: "p-6 border-2 border-secondary bg-secondary/5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 mb-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-bold",
											children: "Pasta premium (prata + ouro)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
										className: "space-y-2 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Prata coloidal + nanopartículas de ouro/diamante" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Ouro não oxida — canal térmico estável" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Condutividade 8 a 14 W/mK" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• Mantém temperatura por ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "10+ anos" })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Aplicação única por mais de uma década" })
										]
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-muted/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8",
									children: "Tabela técnica completa (W/mK, durabilidade e preço)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto rounded-xl border border-border bg-card shadow-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-primary text-primary-foreground",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-left px-4 py-3",
													children: "Tipo"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-left px-4 py-3",
													children: "Condutividade"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-left px-4 py-3",
													children: "Durabilidade"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "text-left px-4 py-3",
													children: "Preço"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: COMPARISON.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: row.premium ? "bg-secondary/10 border-t border-border" : row.bad ? "bg-destructive/5 border-t border-border" : "border-t border-border",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3 font-medium",
													children: row.tipo
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3",
													children: row.k
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3",
													children: row.dura
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "px-4 py-3",
													children: row.preco
												})
											]
										}, i)) })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-3 text-center",
									children: "Fonte: testes próprios em bancada (Ryzen 7 5800X + cooler tower) e datasheets dos fabricantes."
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl mx-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-primary text-center mb-8",
								children: "Como aplicamos profissionalmente em Curitiba"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "space-y-4 text-base",
								children: [
									"Bancada antiestática com pulseira ESD aterrada.",
									"Limpeza completa da pasta antiga com álcool isopropílico 99,8%.",
									"Inspeção visual do IHS, socket e thermal pads.",
									"Aplicação de uma 'ervilha' de pasta premium (Arctic MX-6, Kryonaut ou IC Diamond).",
									"Recolocação do cooler com torque correto e diagonal cruzada.",
									"Teste em Cinebench R23 e HWInfo64 — relatório com temperatura antes/depois.",
									"Garantia escrita de 90 dias e nota fiscal."
								].map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-secondary-foreground font-bold flex items-center justify-center",
										children: i + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-3",
									children: "Quer trocar a pasta térmica do seu PC, notebook ou console?"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary-foreground/80 mb-5 max-w-2xl mx-auto",
									children: [
										"A partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" em desktop. Notebook gamer com pads premium a partir de R$ 220. Atendemos Curitiba, SJP, Pinhais, Colombo, Araucária e Campo Largo."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Troca de pasta térmica premium",
										defaultCity: "Curitiba",
										label: "Solicitar orçamento no WhatsApp",
										variant: "hero",
										size: "xl",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl mx-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-primary text-center mb-6",
									children: "Perguntas frequentes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
									type: "single",
									collapsible: true,
									children: FAQ.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
										value: `f-${i}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
											className: "text-left",
											children: f.q
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, { children: f.a })]
									}, i))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 p-6 rounded-xl border border-border bg-muted/40 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground mb-3",
										children: "Continue lendo no nosso portal de Informática:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-2 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/blog/pasta-termica-ouro-prata-vs-barata-durabilidade",
												className: "px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary",
												children: "Matéria completa sobre pasta térmica"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/blog/manutencao-pc-gamer-curitiba",
												className: "px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary",
												children: "Manutenção de PC gamer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/blog/limpeza-interna-pc-curitiba",
												className: "px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary",
												children: "Limpeza interna de PC"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
												to: "/informatica",
												className: "px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary",
												children: "Assistência de Informática"
											})
										]
									})]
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
var SplitComponent = PastaTermica;
//#endregion
export { SplitComponent as component };
