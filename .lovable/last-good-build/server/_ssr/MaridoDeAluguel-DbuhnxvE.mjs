import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as Wrench } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MaridoDeAluguel-DbuhnxvE.js
var import_jsx_runtime = require_jsx_runtime();
var MaridoDeAluguel = () => {
	const services = [
		"Montagem de móveis",
		"Fixação de suportes de TV",
		"Fixação de quadros e espelhos",
		"Instalação de prateleiras",
		"Pequenos consertos",
		"Troca de fechaduras",
		"Ajustes em portas e janelas",
		"Instalação de varais",
		"Instalação de cortinas e persianas",
		"Reparos em móveis",
		"Instalação de acessórios de banheiro",
		"Soluções rápidas e práticas"
	];
	const rich = pillarContent["marido-de-aluguel"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Marido de Aluguel em Curitiba | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "description",
		content: "Marido de aluguel em Curitiba e região. Montagem de móveis, fixação de TVs, pequenos consertos. A partir de R$ 99,99. Ligue: WhatsApp"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Marido de Aluguel",
		subtitle: "Soluções rápidas e práticas para sua casa",
		description: "Montagem de móveis, fixação de suportes, TVs, quadros, prateleiras, pequenos consertos e muito mais.",
		icon: Wrench,
		services,
		relatedLinks: [
			{
				label: "FAQ - Marido de Aluguel",
				href: "/faq-marido-de-aluguel"
			},
			{
				label: "Sobre Marido de Aluguel",
				href: "/sobre-marido-de-aluguel"
			},
			{
				label: "Montagem de Móveis",
				href: "/montagem-moveis"
			},
			{
				label: "Marido de Aluguel Curitiba",
				href: "/marido-aluguel-curitiba"
			},
			{
				label: "Marido de Aluguel São José dos Pinhais",
				href: "/marido-aluguel-sao-jose-dos-pinhais"
			},
			{
				label: "Marido de Aluguel Pinhais",
				href: "/marido-aluguel-pinhais"
			},
			{
				label: "Marido de Aluguel Colombo",
				href: "/marido-aluguel-colombo"
			}
		],
		longIntro: rich.longIntro,
		howToSteps: rich.howToSteps,
		included: rich.included,
		notIncluded: rich.notIncluded,
		priceTable: rich.priceTable,
		faqs: rich.faqs,
		aggregateRating: rich.aggregateRating,
		schemaData: {
			serviceName: "Marido de Aluguel",
			serviceDescription: "Marido de aluguel em Curitiba e região. Montagem de móveis, fixação de TVs, pequenos consertos.",
			serviceUrl: "https://www.mestredosservicos.com.br/marido-de-aluguel",
			serviceType: "Handyman"
		}
	})] });
};
//#endregion
export { MaridoDeAluguel as default };
