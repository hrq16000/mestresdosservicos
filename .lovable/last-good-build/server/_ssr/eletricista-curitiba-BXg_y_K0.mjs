import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Zap } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { n as eletricistaEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eletricista-curitiba-BXg_y_K0.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = eletricistaEnrichment("Curitiba");
var EletricistaCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Eletricista em Curitiba 24h | NR-10, Laudo e Emergência | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Eletricista em Curitiba com NR-10. Instalação de tomadas, disjuntores, chuveiros, quadros, laudo NBR 5410 e emergência em até 90 min. A partir de R$ 99,99."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/eletricista-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Eletricista",
		serviceSlug: "eletrica",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Zap,
		description: "Eletricista residencial e comercial em Curitiba com certificação NR-10. Instalação, manutenção, laudo NBR 5410, atendimento emergencial e regularização Copel.",
		services: services.eletrica.services,
		neighborhoods: locations.curitiba.neighborhoods,
		priceTable: enrichment.priceTable,
		priceCatalogCategory: "eletrica",
		processSteps: enrichment.processSteps,
		brands: enrichment.brands,
		differentials: enrichment.differentials,
		testimonials: enrichment.testimonials,
		extraFaqs: enrichment.extraFaqs
	})] });
};
var SplitComponent = EletricistaCuritiba;
//#endregion
export { SplitComponent as component };
