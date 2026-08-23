import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Fn as Clock, P as ShieldCheck, o as Wifi } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PriceWhatsAppCTA } from "./PriceWhatsAppCTA-D84A7-wx.mjs";
import { t as NetworkPeripheralsSection } from "./NetworkPeripheralsSection-DrdT_qX5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConfiguracaoWifiCuritiba-DtjsR5it.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var URL = `${SITE}/configuracao-wifi-curitiba`;
var CITY = "Curitiba";
var priceTable = [
	{
		item: "Diagnóstico e otimização de rede Wi-Fi existente",
		price: "R$ 99,99",
		duration: "até 30 min"
	},
	{
		item: "Instalação e configuração de roteador",
		price: "R$ 149,99",
		duration: "45 min a 1h"
	},
	{
		item: "Instalação de repetidor / extensor de sinal",
		price: "R$ 149,99",
		duration: "45 min a 1h"
	},
	{
		item: "Sistema mesh (2 a 3 nós)",
		price: "A partir de R$ 299,99",
		duration: "1h30 a 2h30"
	},
	{
		item: "Cabeamento estruturado por ponto",
		price: "A partir de R$ 199,99/ponto",
		duration: "sob projeto"
	},
	{
		item: "Configuração de Smart TV / streaming em Wi-Fi",
		price: "R$ 99,99",
		duration: "até 30 min"
	}
];
var serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Instalação e configuração de Wi-Fi",
	name: `Configuração de Wi-Fi em ${CITY}`,
	description: "Instalação de roteador, mesh, repetidor e cabeamento estruturado em Curitiba. Correção de internet lenta, apps travando e Smart TV sem conexão. A partir de R$ 99,99.",
	provider: {
		"@type": "LocalBusiness",
		name: "Mestre dos Serviços",
		url: SITE,
		telephone: "+5541997452053",
		address: {
			"@type": "PostalAddress",
			addressLocality: CITY,
			addressRegion: "PR",
			addressCountry: "BR"
		}
	},
	areaServed: {
		"@type": "City",
		name: CITY
	},
	url: URL,
	offers: {
		"@type": "Offer",
		availability: "https://schema.org/InStock",
		priceCurrency: "BRL",
		priceSpecification: {
			"@type": "PriceSpecification",
			priceCurrency: "BRL",
			minPrice: "99.99",
			description: "A partir de R$ 99,99"
		}
	},
	aggregateRating: {
		"@type": "AggregateRating",
		ratingValue: "4.9",
		reviewCount: "96",
		bestRating: "5"
	}
};
var faqs = [
	{
		q: `Quanto custa configurar Wi-Fi em ${CITY}?`,
		a: `Diagnóstico e otimização de rede existente em ${CITY} parte de R$ 99,99 (até 30 min). Instalação de roteador é R$ 149,99. Sistema mesh a partir de R$ 299,99. Cabeamento estruturado a partir de R$ 199,99/ponto.`
	},
	{
		q: "Minha internet está lenta — vocês resolvem sem trocar plano?",
		a: "Sim. Em 70% dos casos o problema é posicionamento do roteador, canais congestionados, firmware desatualizado ou falta de mesh. Medimos velocidade em cada cômodo e propomos solução antes de sugerir equipamento novo."
	},
	{
		q: "Instalam mesh de qual marca?",
		a: "Configuramos todas as principais: TP-Link Deco, Mercusys Halo, Xiaomi, Intelbras Twibi, Asus ZenWiFi e outras. Se você já comprou o kit, configuramos. Se ainda vai comprar, indicamos o mais adequado ao tamanho da residência."
	},
	{
		q: "Vocês fazem cabeamento estruturado (rede cabeada)?",
		a: `Sim, em ${CITY} e RMC. Fazemos passagem de cabo, crimpagem, patch panel e organização de rack para residências e escritórios. Ideal para home office, streaming 4K e câmeras IP.`
	},
	{
		q: "Configuração de Smart TV no Wi-Fi entra nesse preço?",
		a: `Sim, R$ 99,99 (até 30 min) para configurar Wi-Fi, contas Netflix/YouTube/Prime e reset de firmware em qualquer Smart TV (Samsung Tizen, LG webOS, Android TV, Roku).`
	},
	{
		q: `Vocês configuram impressora em rede em ${CITY}?`,
		a: `Sim, quando a impressora já está funcional: instalamos o driver oficial, colocamos o equipamento na rede Wi-Fi ou cabeada, definimos IP fixo, liberamos o compartilhamento entre os computadores e destravamos a fila de impressão. Também reconfiguramos tudo depois de troca de roteador ou de provedor.`
	},
	{
		q: "Vocês consertam a impressora nessa visita de rede?",
		a: "Não. Nesta página o atendimento de impressoras e periféricos se limita à configuração, comunicação e compartilhamento em rede. Defeitos mecânicos ou eletrônicos (roletes, fusor, cabeçote, placa lógica) dependem de assistência específica para o equipamento."
	}
];
var faqSchema = {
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
			name: "Informática Curitiba",
			item: `${SITE}/informatica-curitiba`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Configuração de Wi-Fi Curitiba",
			item: URL
		}
	]
};
var ConfiguracaoWifiCuritiba = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Configuração de Wi-Fi em Curitiba | Roteador, Mesh e Cabeamento | R$ 99,99" }),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Instalação e configuração de Wi-Fi em Curitiba: roteador, mesh, repetidor e cabeamento estruturado. Corrige internet lenta e Smart TV sem conexão. A partir de R$ 99,99. WhatsApp."
	}),
	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
		rel: "canonical",
		href: URL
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
					className: "bg-hero py-16 md:py-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl mx-auto text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-10 w-10 text-secondary" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
								children: "Configuração de Wi-Fi em Curitiba"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl text-secondary font-semibold mb-4",
								children: "Roteador, mesh e cabeamento — a partir de R$ 99,99"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-lg mb-8",
								children: "Corrigimos internet lenta, Wi-Fi que não alcança cômodos, Smart TV que não conecta e apps travando. Diagnóstico com medição de sinal em cada ambiente antes de propor solução."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
								placement: "hero",
								variant: "hero",
								size: "xl",
								noticeClassName: "text-primary-foreground/70"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-background",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-4xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
								children: "Preços e duração estimada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border bg-card overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-muted/50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Serviço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Preço"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "p-4 text-sm font-semibold",
												children: "Duração"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: priceTable.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4",
												children: r.item
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-4 font-semibold text-primary",
												children: r.price
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-4 text-muted-foreground flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), r.duration]
											})
										]
									}, r.item)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground mt-3",
								children: "Equipamentos (roteador, mesh, cabo, patch panel) orçados à parte ou fornecidos pelo cliente."
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkPeripheralsSection, { city: CITY }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-muted/50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-3xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl md:text-3xl font-bold text-center mb-8",
							children: "Perguntas frequentes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: faqs.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "bg-card rounded-xl border p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer font-semibold",
									children: f.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-muted-foreground",
									children: f.a
								})]
							}, f.q))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-16 bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-10 w-10 text-secondary-foreground mx-auto mb-3" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2",
								children: "Atendimento no mesmo dia em Curitiba"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-secondary-foreground/80 mb-6",
								children: "Descreva o problema pelo WhatsApp e receba orçamento antes da visita."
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
//#endregion
export { ConfiguracaoWifiCuritiba as t };
