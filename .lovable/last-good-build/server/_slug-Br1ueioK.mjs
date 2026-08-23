import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, n as Navigate$1, t as Link$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { En as Droplet, Fn as Clock, Ot as MapPin, P as ShieldCheck, Qn as Camera, _t as Monitor, lt as Paintbrush, nn as Hammer, r as Wrench, t as Zap } from "./_libs/lucide-react.mjs";
import { r as Header } from "./_ssr/Header-BjthitoM.mjs";
import { t as Footer } from "./_ssr/Footer-D89sKhrK.mjs";
import { t as WhatsAppCTAButton } from "./_ssr/WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "./_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./_ssr/LocalServiceGallery-_JFhTs2Q.mjs";
import { n as getLocalFaqs, t as buildLocalFaqSchema } from "./_ssr/localFaqs-BJ4iUVnT.mjs";
import { t as NAP } from "./_ssr/nap-CofUWAM9.mjs";
import { t as CAPITAIS_POR_REGIAO } from "./_ssr/capitaisBrasil-Nrr5mipR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-Br1ueioK.js
var import_jsx_runtime = require_jsx_runtime();
var SERVICOS = [
	{
		icon: Zap,
		nome: "Eletricista",
		desc: "Instalações, tomadas, disjuntores, curto-circuito."
	},
	{
		icon: Droplet,
		nome: "Encanador",
		desc: "Vazamentos, desentupimento, troca de registros."
	},
	{
		icon: Paintbrush,
		nome: "Pintor",
		desc: "Pintura interna/externa, texturas e reparos."
	},
	{
		icon: Hammer,
		nome: "Marido de Aluguel",
		desc: "Pequenos reparos, montagens e ajustes."
	},
	{
		icon: Monitor,
		nome: "Informática",
		desc: "Suporte técnico, formatação, redes e Wi-Fi."
	},
	{
		icon: Camera,
		nome: "CFTV / Câmeras",
		desc: "Instalação e manutenção de câmeras."
	}
];
var CapitalPage = () => {
	const { slug } = useParams();
	const capital = CAPITAIS_POR_REGIAO.flatMap((r) => r.capitais.map((c) => ({
		...c,
		regiao: r.nome
	}))).find((c) => c.slug === slug);
	if (!capital) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/locais",
		replace: true
	});
	if (capital.slug === "curitiba") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate$1, {
		to: "/curitiba",
		replace: true
	});
	const url = `https://www.mestredosservicos.com.br/capital/${capital.slug}`;
	const title = `Serviços em ${capital.nome} (${capital.uf}) — Prestadores Parceiros | Mestre dos Serviços`;
	const description = `Eletricista, encanador, pintor, informática, montagem e CFTV em ${capital.nome}/${capital.uf} via prestadores parceiros credenciados. A partir de R$ 99,99 por até 30 minutos — valor varia por serviço, deslocamento, prestador e atividade.`;
	const localBusiness = {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		name: `Mestre dos Serviços — ${capital.nome}/${capital.uf} (Parceiros)`,
		description,
		url,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: capital.nome,
			addressRegion: capital.uf,
			addressCountry: "BR"
		},
		areaServed: {
			"@type": "City",
			name: capital.nome,
			addressRegion: capital.uf,
			addressCountry: "BR"
		},
		serviceType: SERVICOS.map((s) => s.nome),
		priceRange: NAP.priceRange,
		offers: {
			"@type": "AggregateOffer",
			priceCurrency: "BRL",
			lowPrice: "99.99",
			description: "A partir de R$ 99,99 por até 30 minutos. O valor final depende do serviço, deslocamento, prestador e atividade. Atendimento via prestadores parceiros credenciados."
		},
		disambiguatingDescription: "Atendimento via prestadores parceiros credenciados. Valores podem variar conforme o parceiro local e a atividade."
	};
	const breadcrumb = {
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
				name: "Capitais",
				item: "https://www.mestredosservicos.com.br/locais"
			},
			{
				"@type": "ListItem",
				position: 3,
				name: capital.nome,
				item: url
			}
		]
	};
	const faqs = getLocalFaqs({
		city: capital.nome,
		uf: capital.uf,
		partnerNetwork: true
	});
	const faqSchema = buildLocalFaqSchema(faqs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: description
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: url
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
			property: "og:url",
			content: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(localBusiness)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumb)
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
						className: "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-12 md:py-16",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
										" Capital — Região ",
										capital.regiao
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold mb-3",
									children: [
										"Serviços em ",
										capital.nome,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "opacity-80",
											children: ["/ ", capital.uf]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-base md:text-lg opacity-90 max-w-3xl",
									children: [
										"Atendimento via ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "prestadores parceiros credenciados" }),
										" em ",
										capital.nome,
										". Eletricista, encanador, pintor, informática, montagem de móveis e CFTV."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-3 mt-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " A partir de R$ 99,99 — até 30 min"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 bg-background/15 backdrop-blur rounded-full px-3 py-1.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), " Garantia 90 dias (CDC)"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultService: "Outro",
										defaultCity: capital.nome,
										size: "lg",
										label: `Falar com parceiro em ${capital.nome}`
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 md:py-14 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-5xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 mb-8 text-sm text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Importante:" }),
										" em ",
										capital.nome,
										"/",
										capital.uf,
										" o atendimento é feito por prestadores parceiros credenciados. O ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "valor final depende do serviço, deslocamento, do prestador e da atividade" }),
										". Você recebe orçamento pré-aprovado por WhatsApp antes de qualquer execução."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-6",
									children: ["Serviços disponíveis em ", capital.nome]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
									children: SERVICOS.map((s) => {
										const Icon = s.icon;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-card border border-border rounded-xl p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 mb-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "bg-primary/10 rounded-lg p-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-primary" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-semibold text-foreground",
													children: s.nome
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground",
												children: s.desc
											})]
										}, s.nome);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 bg-card border border-border rounded-xl p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "font-display text-xl font-bold text-foreground mb-3 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "h-5 w-5 text-primary" }), " Como funciona"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
										className: "list-decimal pl-5 text-sm text-foreground space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Você descreve o problema no quiz e envia pelo WhatsApp." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"Um parceiro credenciado em ",
												capital.nome,
												" retorna com orçamento."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Você aprova por WhatsApp antes do serviço começar — sem surpresas." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Garantia mínima de 90 dias conforme CDC." })
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-10 text-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/locais",
										className: "text-primary underline font-medium",
										children: "← Ver todas as capitais"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city: `${capital.nome}/${capital.uf}`,
						count: 6,
						className: "py-12 bg-background border-t border-border/40"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/30 border-t border-border/40",
						"aria-labelledby": "faq-capital",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "faq-capital",
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-6",
								children: [
									"Perguntas frequentes — ",
									capital.nome,
									"/",
									capital.uf
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "bg-card rounded-lg border border-border/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "font-semibold cursor-pointer text-foreground",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground leading-relaxed",
										children: f.a
									})]
								}, f.q))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = CapitalPage;
//#endregion
export { SplitComponent as component };
