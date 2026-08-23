import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, st as PhoneCall } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Interfones-DrWEwbJc.js
var import_jsx_runtime = require_jsx_runtime();
var Interfones = () => {
	const services = [
		"Instalação de interfone residencial (apartamento e casa)",
		"Troca de monofone com chiado, eco ou microfonia",
		"Conserto de interfone sem áudio ou sem acionar portão",
		"Instalação e reparo de videoporteiro (interfone com vídeo)",
		"Migração para interfone IP com aplicativo no celular",
		"Reparo de central coletiva de condomínio (HDL Centrix, Intelbras TDMI)",
		"Reprogramação de prefixo, senha e nome no display",
		"Troca de fechadura eletromagnética e fecho elétrico do portão",
		"Reparo de fiação rompida, oxidada ou queimada por raio",
		"Instalação de fonte estabilizada e no-break para central",
		"Integração de interfone com câmera CFTV no hall",
		"Manutenção preventiva mensal para condomínios",
		"Plantão 24h para portão que não abre",
		"Atendimento Intelbras, HDL, Amelco, Thevear, Lider, Maxcom, Khronos, Agcom",
		"Atendimento em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo"
	];
	const relatedLinks = [
		{
			label: "Alarmes e segurança eletrônica",
			href: "/alarmes-pilar"
		},
		{
			label: "CFTV e câmeras de segurança",
			href: "/cftv"
		},
		{
			label: "Elétrica profissional",
			href: "/eletrica"
		},
		{
			label: "Fechaduras e travas",
			href: "/fechaduras"
		},
		{
			label: "Marido de aluguel",
			href: "/marido-de-aluguel"
		},
		{
			label: "Atendimento em Curitiba",
			href: "/curitiba"
		},
		{
			label: "Atendimento em São José dos Pinhais",
			href: "/sao-jose-dos-pinhais"
		},
		{
			label: "Atendimento em Pinhais",
			href: "/pinhais"
		}
	];
	const rich = pillarContent["interfones"];
	const interfonesBairroSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-muted/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-4xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold mb-2",
						children: "Onde precisa de interfone?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-foreground/70",
						children: [
							"Mande no WhatsApp o ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "bairro" }),
							" e o ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "tipo de problema" }),
							" (sem áudio, portão não abre, vídeo sem imagem, instalar do zero…). Diagnóstico inicial em poucos minutos."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs uppercase tracking-wide font-semibold text-foreground/60 mb-3",
						children: "Tipo de problema mais comum"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap justify-center gap-2",
						children: [
							"Instalação do zero",
							"Sem áudio / chiado",
							"Portão não abre",
							"Vídeo sem imagem",
							"Migrar para IP / app",
							"Manutenção condomínio",
							"Troca de monofone",
							"Reparo de fiação"
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://wa.me/5541997452053?text=${encodeURIComponent(`Olá! Preciso de interfone em Curitiba/RM — problema: ${p}.`)}`,
							target: "_blank",
							rel: "noopener",
							onClick: () => window.dataLayer?.push({
								event: "interfones_problem_chip",
								label: p,
								surface: "interfones_pillar"
							}),
							className: "text-xs rounded-full px-3 py-1.5 border border-border bg-card hover:border-secondary hover:bg-secondary/10 transition-colors font-medium",
							children: p
						}, p))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card border border-border/60 rounded-2xl p-6 md:p-8 mb-8 text-center shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
						defaultService: "Interfones",
						defaultCity: "Curitiba",
						surface: "interfones_pillar",
						placement: "mid",
						label: "Falar sobre meu interfone no WhatsApp",
						variant: "whatsapp",
						size: "xl"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 text-xs text-foreground/60",
						children: [
							"Prefere mandar mensagem direta sem o quiz?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `https://wa.me/5541997452053?text=${encodeURIComponent("Olá! Preciso de atendimento para interfone em Curitiba/RM. Pode me ajudar?")}`,
								target: "_blank",
								rel: "noopener",
								onClick: () => window.dataLayer?.push({
									event: "interfones_wa_direct",
									surface: "interfones_pillar"
								}),
								className: "underline font-semibold text-secondary hover:text-secondary/80",
								children: "Abrir WhatsApp com mensagem pronta →"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg md:text-xl font-bold mb-3 text-center",
					children: "Atendimento por bairro em Curitiba"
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
							label: "Juvevê",
							slug: "juveve"
						},
						{
							label: "Portão",
							slug: "portao"
						}
					].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
						to: `/interfones/curitiba/${b.slug}`,
						className: "inline-flex items-center gap-1.5 bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60 hover:bg-secondary/5 transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 text-secondary" }),
							"Interfones em ",
							b.label
						]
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
						to: `/interfones/${c.slug}`,
						className: "bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60",
						children: ["Interfones em ", c.label]
					}, c.slug))
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Interfones em Curitiba: Instalação, Conserto e Manutenção | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação e conserto de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/interfones"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Interfones em Curitiba: Instalação, Conserto e Manutenção"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Conserto e instalação de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/interfones"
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
						name: "Interfones",
						item: "https://www.mestredosservicos.com.br/interfones"
					}
				]
			})
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Interfones: Instalação, Conserto e Manutenção em Curitiba",
		subtitle: "Residencial, condomínio, videoporteiro e IP — Intelbras, HDL, Amelco e mais",
		description: "Conserto de interfone chiando, sem áudio, com portão travado ou central queimada. Instalação de videoporteiro e migração para sistema IP com app no celular. Atendimento em Curitiba e Região Metropolitana, com plantão 24h.",
		icon: PhoneCall,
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
			serviceName: "Interfones",
			serviceDescription: "Instalação, conserto, manutenção e modernização de interfones residenciais, condominiais, videoporteiros e sistemas IP em Curitiba e Região Metropolitana.",
			serviceUrl: "https://www.mestredosservicos.com.br/interfones",
			serviceType: "HomeAndConstructionBusiness"
		},
		extraSections: interfonesBairroSection
	})] });
};
//#endregion
export { Interfones as default };
