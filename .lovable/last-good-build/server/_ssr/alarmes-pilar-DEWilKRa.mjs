import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { ur as Bell } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alarmes-pilar-DEWilKRa.js
var import_jsx_runtime = require_jsx_runtime();
var AlarmesPilar = () => {
	const services = [
		"Instalação de alarmes Intelbras (AMT, ANM, AMT-Connect)",
		"Instalação de alarmes JFL (Active 8/20/32)",
		"Sensores infravermelho IVP e magnéticos",
		"Sirenes internas e externas",
		"Comunicador GPRS, Wi-Fi e IP",
		"Integração com app no celular",
		"Monitoramento 24h opcional",
		"Configuração de partições e usuários",
		"Manutenção e troca de bateria",
		"Projetos para residências, comércio e condomínios",
		"Integração com CFTV e cerca elétrica",
		"Atendimento em Curitiba e RM"
	];
	const relatedLinks = [
		{
			label: "CFTV e Câmeras",
			href: "/cftv"
		},
		{
			label: "Elétrica Profissional",
			href: "/eletrica"
		},
		{
			label: "Fechaduras Eletrônicas",
			href: "/fechaduras"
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
	const rich = pillarContent["alarmes"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Alarmes Residenciais e Comerciais em Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de alarmes Intelbras e JFL em Curitiba e RM: sensores, sirenes, app no celular e monitoramento 24h. Residências, comércio e condomínios. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/alarmes-pilar"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Alarmes Residenciais e Comerciais em Curitiba"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Instalação de alarmes Intelbras e JFL em Curitiba e RM: sensores, sirenes, app no celular e monitoramento 24h."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/alarmes-pilar"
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
						name: "Alarmes",
						item: "https://www.mestredosservicos.com.br/alarmes-pilar"
					}
				]
			})
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Alarmes: Segurança Eletrônica em Curitiba",
		subtitle: "Intelbras e JFL com app no celular e monitoramento 24h",
		description: "Sistemas de alarme residenciais, comerciais e para condomínios em Curitiba e RM, com técnicos certificados e integração com CFTV.",
		icon: Bell,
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
			serviceName: "Alarmes e Segurança Eletrônica",
			serviceDescription: "Instalação de alarmes Intelbras e JFL, sensores, sirenes e monitoramento em Curitiba e RM.",
			serviceUrl: "https://www.mestredosservicos.com.br/alarmes-pilar",
			serviceType: "SecurityService"
		}
	})] });
};
var SplitComponent = AlarmesPilar;
//#endregion
export { SplitComponent as component };
