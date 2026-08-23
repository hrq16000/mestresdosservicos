import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Nt as Lock, O as Star, Q as Quote } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
import { t as LocalBusinessSchema } from "./LocalBusinessSchema-DR0AgJfP.mjs";
import { t as NeighborhoodWhatsAppCTA } from "./NeighborhoodWhatsAppCTA-BXDjE1NU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Fechaduras-z2i_Fzs5.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Bloco de depoimentos com schema Review por item.
* Pensado para reforçar prova social específica do serviço.
*/
var ServiceTestimonials = ({ service, reviews, pageUrl }) => {
	if (!reviews.length) return null;
	const schema = {
		"@context": "https://schema.org",
		"@graph": reviews.map((r, i) => ({
			"@type": "Review",
			"@id": pageUrl ? `${pageUrl}#review-${i + 1}` : void 0,
			itemReviewed: {
				"@type": "Service",
				name: service,
				provider: {
					"@type": "LocalBusiness",
					name: "Mestre dos Serviços"
				}
			},
			reviewRating: {
				"@type": "Rating",
				ratingValue: r.rating,
				bestRating: 5,
				worstRating: 1
			},
			author: {
				"@type": "Person",
				name: r.author
			},
			datePublished: r.date,
			reviewBody: r.text
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "py-16 bg-background",
		"aria-label": `Depoimentos de ${service}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(schema)
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
				children: ["O que dizem sobre nosso serviço de ", service]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
				children: reviews.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-xl border border-border/60 bg-card p-5 shadow-card flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
							className: "h-5 w-5 text-secondary mb-3",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-foreground/80 text-sm leading-relaxed mb-4 flex-1",
							children: [
								"\"",
								r.text,
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 mb-2",
							"aria-label": `${r.rating} de 5 estrelas`,
							children: Array.from({ length: 5 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: idx < r.rating ? "h-4 w-4 fill-secondary text-secondary" : "h-4 w-4 text-muted-foreground" }, idx))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-foreground/60",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground/80",
									children: r.author
								}),
								r.neighborhood && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", r.neighborhood] }),
								r.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", r.city] })
							]
						})
					]
				}, i))
			})]
		})]
	});
};
var Fechaduras = () => {
	const services = [
		"Abertura de porta sem dano",
		"Troca de fechadura simples e tetra",
		"Troca de segredo (mesma fechadura)",
		"Instalação de fechadura digital biométrica",
		"Cópia de chave Pado, Stam, La Fonte",
		"Cópia de chave tetra registrada",
		"Reparo em fechadura emperrada",
		"Plantão chaveiro 24h",
		"Instalação de fechadura elétrica",
		"Configuração de app para fechadura digital (Yale, Tedge, Intelbras)",
		"Atendimento a condomínios",
		"Troca de cilindro Yale, Pado, Stam"
	];
	const relatedLinks = [
		{
			label: "Marido de Aluguel",
			href: "/marido-de-aluguel"
		},
		{
			label: "CFTV e Segurança",
			href: "/cftv"
		},
		{
			label: "Alarmes Residenciais",
			href: "/alarmes-pilar"
		},
		{
			label: "Elétrica Profissional",
			href: "/eletrica"
		},
		{
			label: "Mestre dos Serviços em Curitiba",
			href: "/curitiba"
		},
		{
			label: "Atendimento em São José dos Pinhais",
			href: "/sao-jose-dos-pinhais"
		}
	];
	const rich = pillarContent["fechaduras"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Chaveiro 24h e Troca de Fechadura em Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Chaveiro 24h em Curitiba e RM. Abertura sem dano, troca de fechadura, troca de segredo, instalação de fechadura digital biométrica Yale, Intelbras, Tedge. Atendimento a condomínios. A partir de R$ 99,99. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "chaveiro curitiba, chaveiro 24h, troca fechadura curitiba, fechadura digital, biometria, yale, intelbras, tedge, abertura porta travada, condominio"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Chaveiro 24h e Fechaduras em Curitiba | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Abertura sem dano, troca de segredo, fechadura digital. Atendimento 24h em Curitiba e RM."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/fechaduras"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Fechaduras & Chaveiro 24h",
		subtitle: "Abertura sem dano, troca e fechaduras digitais",
		description: "Chaveiro técnico em Curitiba e RM com plantão 24h, abertura não-destrutiva, troca de segredo, fechaduras tetra e digitais Yale, Intelbras e Tedge.",
		icon: Lock,
		services,
		relatedLinks,
		longIntro: rich.longIntro,
		howToSteps: rich.howToSteps,
		included: rich.included,
		notIncluded: rich.notIncluded,
		priceTable: rich.priceTable,
		faqs: rich.faqs,
		aggregateRating: rich.aggregateRating,
		extraSections: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalBusinessSchema, {
				name: "Mestre dos Serviços — Chaveiro 24h",
				description: "Chaveiro 24h em Curitiba e RM. Abertura sem dano, troca de fechadura e fechaduras digitais Yale, Intelbras e Tedge.",
				city: "Curitiba",
				url: "https://www.mestredosservicos.com.br/fechaduras",
				service: "Chaveiro e Fechaduras"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeighborhoodWhatsAppCTA, {
				service: "Chaveiro e Fechaduras",
				city: "Curitiba",
				neighborhoods: [
					"Centro",
					"Batel",
					"Água Verde",
					"Portão",
					"Santa Felicidade",
					"Boa Vista",
					"Cajuru",
					"Boqueirão",
					"Xaxim",
					"Pinheirinho",
					"Bacacheri",
					"Bigorrilho"
				],
				subtitle: "Plantão 24h com tempo médio de até 30 minutos para abertura sem dano. Toque no seu bairro e fale com o chaveiro responsável."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceTestimonials, {
				service: "Chaveiro e Fechaduras",
				reviews: [
					{
						author: "Mariana R.",
						neighborhood: "Batel",
						city: "Curitiba",
						rating: 5,
						date: "2026-04-12",
						text: "Fiquei trancada para fora à noite. Em 25 minutos o chaveiro chegou e abriu a porta sem nenhum dano. Atendimento educado e preço justo."
					},
					{
						author: "Eduardo L.",
						neighborhood: "São José dos Pinhais",
						city: "São José dos Pinhais",
						rating: 5,
						date: "2026-03-28",
						text: "Troquei a fechadura comum por uma digital biométrica Yale. Configuraram o app, ensinaram a família toda. Recomendo demais."
					},
					{
						author: "Síndico — Edifício Solar",
						neighborhood: "Cabral",
						city: "Curitiba",
						rating: 5,
						date: "2026-02-14",
						text: "Atenderam emergência de portaria às 23h. Troca de segredo no mesmo dia e relatório por escrito para a assembleia. Profissionalismo total."
					},
					{
						author: "Patrícia S.",
						neighborhood: "Pinhais",
						city: "Pinhais",
						rating: 5,
						date: "2026-01-30",
						text: "Fechadura tetra emperrada. Resolveram sem precisar trocar, só com manutenção e segredo novo. Honestidade no orçamento."
					},
					{
						author: "Rafael M.",
						neighborhood: "Boqueirão",
						city: "Curitiba",
						rating: 4,
						date: "2026-05-05",
						text: "Instalação de fechadura elétrica no portão. Chegou no horário, instalação caprichada e teste com controle."
					},
					{
						author: "Juliana T.",
						neighborhood: "Centro",
						city: "Curitiba",
						rating: 5,
						date: "2026-05-18",
						text: "Perdi as chaves do escritório. Em menos de 30 minutos abriram a porta e já fizeram cópia tetra. Salvaram meu dia."
					}
				],
				pageUrl: "https://www.mestredosservicos.com.br/fechaduras"
			})
		] }),
		schemaData: {
			serviceName: "Chaveiro e Fechaduras",
			serviceDescription: "Serviço de chaveiro 24h, troca de fechadura, troca de segredo e instalação de fechaduras digitais em Curitiba e RM.",
			serviceUrl: "https://www.mestredosservicos.com.br/fechaduras",
			serviceType: "Locksmith"
		}
	})] });
};
//#endregion
export { Fechaduras as default };
