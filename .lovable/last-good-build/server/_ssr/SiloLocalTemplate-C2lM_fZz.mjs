import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, Yn as Check } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as LocalServiceGallery } from "./LocalServiceGallery-_JFhTs2Q.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiloLocalTemplate-CCMHvITI.js
var import_jsx_runtime = require_jsx_runtime();
var SILO_CITIES = [
	{
		city: "Curitiba",
		citySlug: "curitiba"
	},
	{
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais"
	},
	{
		city: "Pinhais",
		citySlug: "pinhais"
	},
	{
		city: "Colombo",
		citySlug: "colombo"
	},
	{
		city: "Araucária",
		citySlug: "araucaria"
	},
	{
		city: "Campo Largo",
		citySlug: "campo-largo"
	}
];
var SILOS = {
	interfonia: {
		niche: "interfonia",
		slug: "interfonia",
		title: "Interfonia",
		niceTitle: "Interfonia residencial e predial",
		hubDescription: "Instalação, troca e manutenção de interfones em casas, prédios e condomínios. Atendemos marcas Intelbras, HDL, Amelco, Líder, Khronos e Citrox.",
		bullets: [
			"Instalação de interfone com vídeo e áudio",
			"Troca de monofones, módulos externos e fonte",
			"Integração com fechadura elétrica e portão",
			"Manutenção de central de interfonia coletiva",
			"Atendimento a síndicos e administradoras"
		],
		related: [
			{
				label: "CFTV e Câmeras",
				href: "/cftv"
			},
			{
				label: "Alarmes",
				href: "/alarmes"
			},
			{
				label: "Elétrica",
				href: "/eletrica"
			}
		]
	},
	alarmes: {
		niche: "alarmes",
		slug: "alarmes",
		title: "Alarmes",
		niceTitle: "Sistemas de alarme monitorado",
		hubDescription: "Instalação e manutenção de alarmes residenciais, comerciais e prediais. Marcas Intelbras, JFL, ECP, Genno, PPA e Garnet — com sensores, sirene e app de monitoramento.",
		bullets: [
			"Instalação de central + sensores de presença",
			"Configuração de app de monitoramento remoto",
			"Manutenção e troca de baterias",
			"Integração com câmeras CFTV",
			"Alarme com sirene externa e botão de pânico"
		],
		related: [
			{
				label: "CFTV e Câmeras",
				href: "/cftv"
			},
			{
				label: "Interfonia",
				href: "/interfonia"
			},
			{
				label: "Cercas Elétricas",
				href: "/eletrica"
			}
		]
	}
};
var SiloLocalTemplate = ({ silo, city, citySlug }) => {
	const isHub = !city;
	const where = isHub ? "Curitiba e Região Metropolitana" : `${city}`;
	const url = isHub ? `https://www.mestredosservicos.com.br/${silo.slug}` : `https://www.mestredosservicos.com.br/${silo.slug}-${citySlug}`;
	const title = isHub ? `${silo.niceTitle} em Curitiba e Região | Mestre dos Serviços` : `${silo.title} em ${city} | Instalação e Manutenção — Mestre dos Serviços`;
	const description = isHub ? silo.hubDescription : `${silo.title} em ${city}: ${silo.hubDescription}`;
	const faqs = [
		{
			q: `Vocês atendem ${silo.title.toLowerCase()} em ${where}?`,
			a: `Sim, atendemos ${where} para instalação, manutenção e troca. Chame no WhatsApp para agenda no mesmo dia.`
		},
		{
			q: `Quais marcas de ${silo.title.toLowerCase()} vocês trabalham?`,
			a: `Trabalhamos com Intelbras, HDL, JFL, ECP, Amelco, Khronos, Líder, PPA, Genno e Garnet — entre outras compatíveis com o sistema atual.`
		},
		{
			q: `Qual o valor mínimo do serviço?`,
			a: `O atendimento começa em R$ 99,99 cobrindo visita + até 30 minutos de mão de obra. Peças e tempo extra são orçados antes da execução (CDC).`
		},
		{
			q: `Vocês emitem nota e dão garantia?`,
			a: `Sim, emitimos nota e garantimos a mão de obra conforme o Código de Defesa do Consumidor. Peças seguem garantia do fabricante.`
		}
	];
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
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
					name: "twitter:card",
					content: "summary_large_image"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify(faqSchema)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: `${silo.title} em ${where} — Mestre dos Serviços`,
				description,
				city: city || "Curitiba",
				url,
				service: silo.title,
				niche: silo.niche
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-12 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }),
										" ",
										where
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3",
									children: [
										silo.title,
										" em ",
										where
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/80 text-base md:text-lg mb-6",
									children: description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city || "Curitiba",
										label: `Falar sobre ${silo.title}`,
										variant: "hero",
										size: "lg",
										noticeClassName: "text-primary-foreground/70"
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: "O que está incluso"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: silo.bullets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5 text-secondary mt-0.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-foreground",
										children: b
									})]
								}, b))
							})]
						})
					}),
					isHub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl md:text-2xl font-bold mb-4 text-center",
								children: [silo.title, " por cidade"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: SILO_CITIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${silo.slug}-${c.citySlug}`,
									className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
									children: [
										silo.title,
										" em ",
										c.city
									]
								}, c.citySlug))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalServiceGallery, {
						city: isHub ? "Curitiba e Região Metropolitana" : city,
						count: 4,
						title: `${silo.title} em ${where}: fotos de atendimentos`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-6 text-center",
								children: "Perguntas Frequentes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "bg-card rounded-lg border border-border/50 p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "font-semibold cursor-pointer",
										children: f.q
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: f.a
									})]
								}, i))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-10 bg-muted/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-3xl text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold mb-3",
								children: "Veja também"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: [silo.related.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: r.href,
									className: "underline text-sm",
									children: r.label
								}, r.href)), !isHub && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${silo.slug}`,
									className: "underline text-sm font-semibold",
									children: ["Hub ", silo.title]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-12 bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3",
									children: ["Solicite um orçamento de ", silo.title.toLowerCase()]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-secondary-foreground/80 mb-5",
									children: [
										"A partir de ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
										" · até 30 minutos · resposta rápida."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
										defaultCity: city || "Curitiba",
										label: "Agendar via WhatsApp",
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
export { SILO_CITIES as n, SiloLocalTemplate as r, SILOS as t };
