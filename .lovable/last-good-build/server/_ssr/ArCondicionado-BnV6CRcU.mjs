import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Sr as AirVent } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ArCondicionado-B_Ah1N4j.js
var import_jsx_runtime = require_jsx_runtime();
var ArCondicionado = () => {
	const services = [
		"Instalação de split hi-wall 9.000 a 30.000 BTU",
		"Instalação de multi-split (2+ evaporadoras)",
		"Instalação de piso-teto e cassete comercial",
		"Higienização química completa (Anvisa RE-09/2003)",
		"Recarga de gás R-32 e R-410A",
		"Conserto de placa, capacitor e motor ventilador",
		"Atendimento em garantia LG, Samsung, Midea",
		"Desinstalação para mudança com vácuo",
		"Manutenção preventiva semestral",
		"Diagnóstico em domicílio",
		"Projeto e instalação para condomínio",
		"Plantão de emergência"
	];
	const relatedLinks = [
		{
			label: "Conserto de Ar-Condicionado por equipamento",
			href: "/conserto-ar-condicionado"
		},
		{
			label: "Elétrica Profissional",
			href: "/eletrica"
		},
		{
			label: "Marido de Aluguel",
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
	const rich = pillarContent["ar-condicionado"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Ar-Condicionado em Curitiba | Instalação e Manutenção" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação, higienização, recarga de gás e conserto de ar-condicionado split e piso-teto em Curitiba e região. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/ar-condicionado"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Ar-Condicionado em Curitiba | Instalação e Manutenção"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Split e piso-teto: instalação com vácuo e teste de pressão, higienização química, recarga de gás e conserto em Curitiba e região."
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
			content: "Ar-Condicionado em Curitiba | Instalação e Manutenção"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "twitter:description",
			content: "Instalação, higienização, recarga de gás e conserto de split em Curitiba e região."
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Ar-Condicionado: Instalação, Manutenção e Conserto",
		subtitle: "Splits, multi-splits e piso-teto com garantia",
		description: "Instalação completa com vácuo, teste de pressão e comissionamento. Higienização química anual e atendimento em garantia das principais marcas.",
		icon: AirVent,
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
			serviceName: "Ar-Condicionado",
			serviceDescription: "Instalação, manutenção e conserto de ar-condicionado split, multi-split e piso-teto em Curitiba e RM.",
			serviceUrl: "https://www.mestredosservicos.com.br/ar-condicionado",
			serviceType: "HVACBusiness"
		}
	})] });
};
//#endregion
export { ArCondicionado as default };
