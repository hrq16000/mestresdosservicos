import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Qn as Camera } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
import { t as CasesRelacionadosBlock } from "./CasesRelacionadosBlock-oMi4eoT6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CFTV-CqbRsljI.js
var import_jsx_runtime = require_jsx_runtime();
var CFTV = () => {
	const services = [
		"Instalação de câmeras de segurança",
		"Configuração de DVR / NVR",
		"Acesso remoto via smartphone",
		"Manutenção em sistemas antigos",
		"Monitoramento via aplicativo",
		"Instalação de alarmes",
		"Fechaduras digitais",
		"Vídeo-porteiro",
		"Projetos completos para residências",
		"Projetos para empresas",
		"Projetos para condomínios",
		"Cercas elétricas"
	];
	const rich = pillarContent["cftv"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "CFTV e Alarmes em Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de câmeras CFTV, alarmes, interfonia e fechaduras digitais em Curitiba e região. A partir de R$ 99,99. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "keywords",
			content: "instalação cftv curitiba, câmeras intelbras, câmeras hikvision, giga security, vivotek, dahua, conserto alarmes intelbras, instalação interfonia hdl, vídeo porteiro intelbras, fechadura digital intelbras, cftv são josé dos pinhais, cftv condomínio, cftv brasil"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "CFTV Intelbras e Hikvision em Curitiba e Brasil | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Instalação e conserto de CFTV, alarmes e interfonia. Marcas Intelbras, Hikvision, Giga, HDL. Curitiba + parceiros em todo o Brasil. A partir de R$ 99,99."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:title",
			content: "CFTV Intelbras e Hikvision em Curitiba e Brasil"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:description",
			content: "CFTV, alarmes, interfonia. Intelbras, Hikvision, Giga, HDL. A partir de R$ 99,99."
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "CFTV & Segurança Eletrônica",
		subtitle: "Proteção completa para sua casa e empresa",
		description: "Instalação de câmeras de segurança, DVR/NVR, acesso remoto, alarmes, fechaduras digitais e projetos completos.",
		icon: Camera,
		services,
		relatedLinks: [
			{
				label: "FAQ - CFTV",
				href: "/faq-cftv"
			},
			{
				label: "Sobre CFTV",
				href: "/sobre-cftv"
			},
			{
				label: "CFTV Curitiba",
				href: "/cftv-curitiba"
			},
			{
				label: "CFTV São José dos Pinhais",
				href: "/cftv-sao-jose-dos-pinhais"
			},
			{
				label: "CFTV Pinhais",
				href: "/cftv-pinhais"
			},
			{
				label: "CFTV Colombo",
				href: "/cftv-colombo"
			}
		],
		longIntro: rich.longIntro,
		howToSteps: rich.howToSteps,
		included: rich.included,
		notIncluded: rich.notIncluded,
		priceTable: rich.priceTable,
		faqs: rich.faqs,
		aggregateRating: rich.aggregateRating,
		extraSections: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CasesRelacionadosBlock, { service: "/cftv" }),
		schemaData: {
			serviceName: "CFTV e Segurança Eletrônica",
			serviceDescription: "Instalação de câmeras de segurança e CFTV em Curitiba e região. DVR, NVR, alarmes, fechaduras digitais.",
			serviceUrl: "https://www.mestredosservicos.com.br/cftv",
			serviceType: "SecuritySystemInstallation"
		}
	})] });
};
//#endregion
export { CFTV as default };
