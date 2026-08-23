import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Fn as Clock, N as Shield, Yn as Check, Yt as House, ar as Building2, b as Truck, ft as Package, hr as Award, r as Wrench, xr as Armchair } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-moveis-BqbWEEQl.js
var import_jsx_runtime = require_jsx_runtime();
var MontagemMoveis = () => {
	const services = [
		{
			icon: Package,
			title: "Montagem de Móveis Novos",
			description: "Montamos móveis de todas as lojas: MadeiraMadeira, Mobly, Tok&Stok, Etna, Magazine Luiza, Casas Bahia, Leroy Merlin e mais."
		},
		{
			icon: Wrench,
			title: "Desmontagem para Mudança",
			description: "Desmontamos seus móveis com cuidado, identificando cada peça para facilitar a remontagem no novo endereço."
		},
		{
			icon: House,
			title: "Remontagem Pós-Mudança",
			description: "Após a mudança, remontamos todos os móveis no novo endereço, garantindo que fiquem perfeitos como antes."
		},
		{
			icon: Building2,
			title: "Móveis Planejados",
			description: "Instalação de móveis planejados e sob medida. Cozinhas, closets, home offices e armários de todas as marcas."
		}
	];
	const detailedServices = [
		"Guarda-roupas e armários",
		"Camas box e cabeceiras",
		"Beliches e bicamas",
		"Cômodas e criados-mudos",
		"Estantes e racks",
		"Mesas de jantar e escritório",
		"Cadeiras e banquetas",
		"Sofás modulados",
		"Escrivaninhas e home office",
		"Sapateiras e organizadores",
		"Berços e móveis infantis",
		"Cristaleiras e buffets",
		"Painéis para TV",
		"Nichos e prateleiras",
		"Cozinhas moduladas",
		"Armários de banheiro"
	];
	const brands = [
		{
			name: "MadeiraMadeira",
			popular: true
		},
		{
			name: "Mobly",
			popular: true
		},
		{
			name: "Tok&Stok",
			popular: true
		},
		{
			name: "Etna",
			popular: true
		},
		{
			name: "IKEA",
			popular: true
		},
		{
			name: "Magazine Luiza",
			popular: false
		},
		{
			name: "Casas Bahia",
			popular: false
		},
		{
			name: "Ponto Frio",
			popular: false
		},
		{
			name: "Leroy Merlin",
			popular: false
		},
		{
			name: "Telhanorte",
			popular: false
		},
		{
			name: "Havan",
			popular: false
		},
		{
			name: "Meu Móvel de Madeira",
			popular: false
		}
	];
	const benefits = [
		{
			icon: Clock,
			title: "Agilidade",
			description: "Montagem rápida e eficiente. Guarda-roupa em até 2 horas."
		},
		{
			icon: Shield,
			title: "Garantia",
			description: "Garantia de 90 dias em toda montagem realizada."
		},
		{
			icon: Award,
			title: "Experiência",
			description: "Montadores experientes com anos de prática."
		},
		{
			icon: Truck,
			title: "Atendimento",
			description: "Vamos até você em Curitiba e região."
		}
	];
	const faqItems = [
		{
			question: "Quanto custa para montar um guarda-roupa?",
			answer: "O valor varia conforme o tamanho e complexidade. Guarda-roupas de 4 a 6 portas custam a partir de R$ 150,00. Enviamos orçamento gratuito por WhatsApp após você enviar fotos do móvel."
		},
		{
			question: "Vocês montam móveis de qualquer loja?",
			answer: "Sim! Montamos móveis de todas as lojas: MadeiraMadeira, Mobly, Tok&Stok, Etna, Magazine Luiza, Casas Bahia, IKEA, Leroy Merlin e qualquer outra. Também montamos móveis planejados."
		},
		{
			question: "Quanto tempo demora a montagem?",
			answer: "Depende do móvel. Um guarda-roupa médio leva de 1h30 a 3h. Uma cama box simples, cerca de 30 minutos. Mesas e cadeiras, de 15 a 30 minutos cada. Informamos o tempo estimado no orçamento."
		},
		{
			question: "E se faltar alguma peça ou parafuso?",
			answer: "Não se preocupe! Nossos montadores levam um kit completo de parafusos, buchas e ferramentas. Se faltar algo específico do fabricante, orientamos como solicitar a reposição."
		},
		{
			question: "Fazem desmontagem para mudança?",
			answer: "Sim! Desmontamos seus móveis com cuidado, identificando e organizando todas as peças para facilitar a remontagem. Também podemos remontar no novo endereço."
		},
		{
			question: "Atendem aos finais de semana?",
			answer: "Atendemos de domingo a quinta-feira, das 10h às 22h. Para sábados, consulte disponibilidade pelo WhatsApp."
		}
	];
	const schemaData = {
		"@context": "https://schema.org",
		"@type": "Service",
		"name": "Montagem e Desmontagem de Móveis",
		"description": "Serviço profissional de montagem e desmontagem de móveis em Curitiba e região. Guarda-roupas, camas, estantes, mesas, móveis planejados.",
		"url": "https://www.mestredosservicos.com.br/montagem-moveis",
		"provider": {
			"@type": "LocalBusiness",
			"name": "Mestre dos Serviços",
			"telephone": "+5541997452053",
			"address": {
				"@type": "PostalAddress",
				"addressLocality": "Curitiba",
				"addressRegion": "PR",
				"addressCountry": "BR"
			}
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
			"@type": "AggregateOffer",
			"lowPrice": "80",
			"highPrice": "500",
			"priceCurrency": "BRL",
			"description": "Valores variam conforme tamanho e complexidade do móvel"
		}
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": faqItems.map((item) => ({
			"@type": "Question",
			"name": item.question,
			"acceptedAnswer": {
				"@type": "Answer",
				"text": item.answer
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de Móveis Curitiba | Montador Profissional | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Montagem e desmontagem de móveis em Curitiba e região. Guarda-roupas, camas, estantes, mesas. Montador profissional. Móveis de todas as lojas. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/montagem-moveis"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Montagem de Móveis Curitiba | Montador Profissional"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, móveis planejados. Orçamento grátis!"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/montagem-moveis"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schemaData)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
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
						className: "bg-hero py-20 md:py-28",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-4xl mx-auto text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-24 h-24 mx-auto mb-8 bg-secondary/20 rounded-3xl flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Armchair, { className: "h-12 w-12 text-secondary" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-6",
										children: "Montagem de Móveis"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl md:text-2xl text-secondary font-semibold mb-4",
										children: "Montador Profissional em Curitiba e Região"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto",
										children: "Montamos e desmontamos móveis de todas as lojas e marcas. Guarda-roupas, camas, estantes, mesas, móveis planejados e muito mais."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-col sm:flex-row gap-4 justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-16",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl md:text-4xl font-bold mb-4",
									children: "Nossos Serviços de Montagem"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-lg max-w-2xl mx-auto",
									children: "Do móvel novo que chegou até a mudança completa, cuidamos de tudo para você."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto",
								children: services.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card rounded-2xl p-8 border border-border/50 shadow-card hover:shadow-lg transition-shadow",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(service.icon, { className: "h-7 w-7 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-xl font-bold text-foreground mb-3",
											children: service.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: service.description
										})
									]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-12",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl md:text-4xl font-bold mb-4",
									children: "Tipos de Móveis que Montamos"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-lg",
									children: "Lista completa de móveis que montamos e desmontamos"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto",
								children: detailedServices.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground text-sm font-medium",
										children: service
									})]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center mb-12",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-3xl md:text-4xl font-bold mb-4",
										children: "Montamos Móveis de Todas as Lojas"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-lg",
										children: "Trabalhamos com móveis de qualquer loja ou fabricante"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-4 max-w-4xl mx-auto",
									children: brands.map((brand, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `px-6 py-3 rounded-full border ${brand.popular ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border/50"} font-medium`,
										children: brand.name
									}, index))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-center text-muted-foreground mt-8",
									children: "E qualquer outra loja ou marca de móveis!"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center mb-12",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl md:text-4xl font-bold mb-4",
									children: "Por Que Nos Escolher?"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto",
								children: benefits.map((benefit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card rounded-2xl p-6 text-center shadow-card border border-border/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 mx-auto mb-4 bg-secondary/20 rounded-xl flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(benefit.icon, { className: "h-7 w-7 text-primary" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold text-foreground text-lg mb-2",
											children: benefit.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: benefit.description
										})
									]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-12",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl md:text-4xl font-bold mb-4",
									children: "Dúvidas Frequentes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground text-lg",
									children: "Respostas para as perguntas mais comuns sobre montagem de móveis"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "max-w-3xl mx-auto space-y-6",
								children: faqItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-card rounded-xl p-6 border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold text-foreground text-lg mb-3",
										children: item.question
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: item.answer
									})]
								}, index))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-16 bg-muted/50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "container",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "max-w-5xl mx-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
										children: "Atendemos em Curitiba e Região"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold text-center mb-4 text-primary",
										children: "Por Cidade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-curitiba",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Curitiba"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-sao-jose-dos-pinhais",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "São José"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-pinhais",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Pinhais"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-colombo",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Colombo"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-araucaria",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Araucária"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-campo-largo",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Campo Largo"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold text-center mb-4 text-primary",
										children: "Bairros de Curitiba"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 mb-8",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-centro-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Centro"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-batel-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Batel"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-agua-verde-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Água Verde"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-portao-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Portão"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-santa-felicidade-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Santa Felicidade"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-boqueirao-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Boqueirão"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-xaxim-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Xaxim"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-cajuru-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Cajuru"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-boa-vista-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Boa Vista"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-bacacheri-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Bacacheri"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-novo-mundo-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Novo Mundo"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-pinheirinho-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Pinheirinho"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/montagem-moveis-capao-raso-curitiba",
												className: "bg-card rounded-lg p-3 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground text-sm",
													children: "Capão Raso"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold text-center mb-4 text-primary",
										children: "Outros Serviços"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-4 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/assistencia-tecnica",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Assistência Técnica"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/informatica",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Informática"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/eletrica",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Elétrica"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/hidraulica",
												className: "bg-card rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-foreground font-medium",
													children: "Hidráulica"
												})
											})
										]
									})
								]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-20 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4",
									children: "Móvel chegou? A gente monta!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-secondary-foreground/80 text-lg mb-8 max-w-xl mx-auto",
									children: "Orçamento grátis pelo WhatsApp. Envie fotos do móvel e receba o valor em minutos."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceWhatsAppCTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = MontagemMoveis;
//#endregion
export { SplitComponent as component };
