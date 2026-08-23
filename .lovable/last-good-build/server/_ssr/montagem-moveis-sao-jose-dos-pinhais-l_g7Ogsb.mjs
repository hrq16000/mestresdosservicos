import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { xr as Armchair } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { i as montagemMoveisEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-moveis-sao-jose-dos-pinhais-DnA7Rcb3.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = montagemMoveisEnrichment("São José dos Pinhais");
var neighborhoods = [
	"Centro",
	"Afonso Pena",
	"Cidade Jardim",
	"Boqueirão",
	"Costeira",
	"Guatupê",
	"Ipê",
	"São Pedro",
	"Aristocrata",
	"Boneca do Iguaçu",
	"Cruzeiro",
	"Del Rey",
	"Ouro Fino",
	"Quissisana",
	"Rio Pequeno",
	"São Domingos",
	"São Marcos",
	"Academia",
	"Águas Belas",
	"Aviação"
];
var services = [
	"Montagem de guarda-roupas",
	"Montagem de camas e beliches",
	"Montagem de estantes e racks",
	"Montagem de mesas e cadeiras",
	"Montagem de cômodas",
	"Montagem de escrivaninhas",
	"Desmontagem para mudança",
	"Remontagem pós-mudança",
	"Móveis planejados",
	"Móveis modulados"
];
var MontagemMoveisSaoJose = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de Móveis São José dos Pinhais | Montador | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Montagem e desmontagem de móveis em São José dos Pinhais. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/montagem-moveis-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Montagem de Móveis",
		serviceSlug: "montagem-moveis",
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: Armchair,
		description: "Montagem e desmontagem de móveis em São José dos Pinhais. Guarda-roupas, camas, estantes, mesas, móveis planejados.",
		services,
		neighborhoods,
		priceTable: enrichment.priceTable,
		priceCatalogCategory: "montagem-moveis",
		processSteps: enrichment.processSteps,
		brands: enrichment.brands,
		differentials: enrichment.differentials,
		testimonials: enrichment.testimonials,
		extraFaqs: enrichment.extraFaqs
	})] });
};
var SplitComponent = MontagemMoveisSaoJose;
//#endregion
export { SplitComponent as component };
