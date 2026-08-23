import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Tn as Droplets } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { t as CasesRelacionadosBlock } from "./CasesRelacionadosBlock-oMi4eoT6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Hidraulica-Bnw6Gb1F.js
var import_jsx_runtime = require_jsx_runtime();
var Hidraulica = () => {
	const rich = pillarContent["hidraulica"];
	const services = [
		"Conserto de vazamentos",
		"Instalação de louças sanitárias",
		"Instalação de metais",
		"Troca de chuveiros",
		"Instalação e reparo de pias",
		"Troca de torneiras",
		"Reparos emergenciais",
		"Adequações hidráulicas",
		"Desentupimento",
		"Instalação de aquecedores",
		"Troca de sifões",
		"Reparo de caixas d'água"
	];
	const relatedLinks = [
		{
			label: "FAQ - Encanador",
			href: "/faq-hidraulica"
		},
		{
			label: "Sobre Encanador",
			href: "/sobre-hidraulica"
		},
		{
			label: "Encanador Curitiba",
			href: "/encanador-curitiba"
		},
		{
			label: "Encanador São José dos Pinhais",
			href: "/encanador-sao-jose-dos-pinhais"
		},
		{
			label: "Encanador Pinhais",
			href: "/encanador-pinhais"
		},
		{
			label: "Encanador Colombo",
			href: "/encanador-colombo"
		}
	];
	const hidraulicaBairroSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-muted/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold mb-2",
						children: "Encanador perto de você"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-foreground/70",
						children: [
							"Mande no WhatsApp o ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "bairro" }),
							" e o ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "tipo de problema" }),
							" ",
							"(vazamento, entupimento, aquecedor que não acende, troca de torneira…). Diagnóstico inicial em poucos minutos. A partir de ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "R$ 99,99" }),
							"."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs uppercase tracking-wide font-semibold text-foreground/60 mb-3",
						children: "Problema mais comum"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap justify-center gap-2",
						children: [
							"Vazamento em torneira/registro",
							"Vazamento dentro da parede",
							"Pia/ralo entupido",
							"Vaso sanitário entupido",
							"Trocar chuveiro/aquecedor",
							"Aquecedor a gás não acende",
							"Caixa d'água com problema",
							"Plantão emergencial 24h"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Preciso de encanador em Curitiba/RM — problema: ${p}.`)}`,
							target: "_blank",
							rel: "noopener",
							onClick: () => window.dataLayer?.push({
								event: "hidraulica_problem_chip",
								label: p,
								surface: "hidraulica_pillar"
							}),
							className: "text-xs rounded-full px-3 py-1.5 border border-border bg-card hover:border-secondary hover:bg-secondary/10 transition-colors font-medium",
							children: p
						}, p))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-card border border-border/60 rounded-2xl p-6 md:p-8 mb-8 text-center shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
						defaultService: "Hidráulica",
						defaultCity: "Curitiba",
						surface: "hidraulica_pillar",
						placement: "mid",
						label: "Falar com encanador no WhatsApp",
						variant: "whatsapp",
						size: "xl"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg md:text-xl font-bold mb-3 text-center",
					children: "Bairros mais atendidos em Curitiba"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap justify-center gap-2 mb-6",
					children: [
						{
							label: "Batel",
							slug: "batel"
						},
						{
							label: "Água Verde",
							slug: "agua-verde"
						},
						{
							label: "Centro",
							slug: "centro"
						},
						{
							label: "Cabral",
							slug: "cabral"
						},
						{
							label: "Boa Vista",
							slug: "boa-vista"
						},
						{
							label: "Bigorrilho",
							slug: "bigorrilho"
						},
						{
							label: "Champagnat",
							slug: "champagnat"
						},
						{
							label: "Jardim Botânico",
							slug: "jardim-botanico"
						}
					].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: `/hidraulica/curitiba/${b.slug}`,
						className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60 hover:bg-secondary/5 transition-colors",
						children: ["Encanador em ", b.label]
					}, b.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg md:text-xl font-bold mb-3 text-center",
					children: "Atendimento por cidade"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap justify-center gap-2",
					children: [
						{
							label: "Curitiba",
							slug: "curitiba"
						},
						{
							label: "São José dos Pinhais",
							slug: "sao-jose-dos-pinhais"
						},
						{
							label: "Pinhais",
							slug: "pinhais"
						},
						{
							label: "Colombo",
							slug: "colombo"
						},
						{
							label: "Araucária",
							slug: "araucaria"
						},
						{
							label: "Campo Largo",
							slug: "campo-largo"
						}
					].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: `/hidraulica/${c.slug}`,
						className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
						children: ["Encanador em ", c.label]
					}, c.slug))
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Encanador 24h em Curitiba e Região | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Encanador em Curitiba e região: vazamentos, desentupimento, louças, chuveiros e aquecedores. A partir de R$ 99,99. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "encanador curitiba, hidráulica curitiba, conserto vazamento, desentupimento, instalação aquecedor bosch, aquecedor rinnai, louça deca, metais docol, chuveiro lorenzetti, encanador são josé dos pinhais, encanador emergência, encanador brasil"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Encanador 24h em Curitiba e Brasil | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Hidráulica, vazamentos, desentupimento e aquecedores Bosch/Rinnai. Curitiba + parceiros nacionais. A partir de R$ 99,99."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/hidraulica"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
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
						name: "Serviços",
						item: "https://www.mestredosservicos.com.br/servicos"
					},
					{
						"@type": "ListItem",
						position: 3,
						name: "Hidráulica",
						item: "https://www.mestredosservicos.com.br/hidraulica"
					}
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:title",
			content: "Encanador 24h em Curitiba e Brasil"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:description",
			content: "Vazamentos, desentupimento, aquecedores. A partir de R$ 99,99."
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Hidráulica & Reparos",
		subtitle: "Soluções completas em hidráulica",
		description: "Conserto de vazamentos, instalação de louças e metais, chuveiros, pias, torneiras e reparos emergenciais.",
		icon: Droplets,
		services,
		relatedLinks,
		longIntro: rich.longIntro,
		howToSteps: rich.howToSteps,
		included: rich.included,
		notIncluded: rich.notIncluded,
		priceTable: rich.priceTable,
		faqs: rich.faqs,
		aggregateRating: rich.aggregateRating,
		schemaData: {
			serviceName: "Encanador / Hidráulica",
			serviceDescription: "Serviços de hidráulica em Curitiba e região. Vazamentos, instalação de louças, chuveiros, torneiras.",
			serviceUrl: "https://www.mestredosservicos.com.br/hidraulica",
			serviceType: "Plumber"
		},
		extraSections: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: "Mestre dos Serviços — Hidráulica",
				description: "Encanador 24h em Curitiba e RM. Vazamentos, desentupimento, aquecedores e troca de louças.",
				city: "Curitiba",
				url: "https://www.mestredosservicos.com.br/hidraulica",
				service: "Hidráulica e Encanador"
			}),
			hidraulicaBairroSection,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CasesRelacionadosBlock, { service: "/hidraulica" })
		] })
	})] });
};
//#endregion
export { Hidraulica as default };
