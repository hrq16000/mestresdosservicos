import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Tn as Droplets } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { r as hidraulicaEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/encanador-curitiba-Dm5JxF-d.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = hidraulicaEnrichment("Curitiba");
var EncanadorCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Encanador em Curitiba 24h | Vazamento, Desentupimento, Geofone | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Encanador em Curitiba com geofone para detecção de vazamento, desentupimento, instalação de aquecedor. Emergência em até 90 min. A partir de R$ 99,99."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/encanador-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Encanador",
		serviceSlug: "hidraulica",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Droplets,
		description: "Encanador em Curitiba para vazamento, desentupimento, detecção com geofone, instalação de aquecedor a gás e caixa d'água. Emergência 24h e garantia conforme CDC.",
		services: services.hidraulica.services,
		neighborhoods: locations.curitiba.neighborhoods,
		priceTable: enrichment.priceTable,
		processSteps: enrichment.processSteps,
		brands: enrichment.brands,
		differentials: enrichment.differentials,
		testimonials: enrichment.testimonials,
		extraFaqs: enrichment.extraFaqs
	})] });
};
var SplitComponent = EncanadorCuritiba;
//#endregion
export { SplitComponent as component };
