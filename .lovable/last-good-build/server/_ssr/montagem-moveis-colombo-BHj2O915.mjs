import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { xr as Armchair } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { i as montagemMoveisEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-moveis-colombo-Dxq2L5o-.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = montagemMoveisEnrichment("Colombo");
var neighborhoods = [
	"Centro",
	"Alto Maracanã",
	"Atuba",
	"Campo Pequeno",
	"Fátima",
	"Guaraituba",
	"Jardim Osasco",
	"Maracanã",
	"Monza",
	"Roça Grande",
	"Santa Terezinha",
	"São Gabriel",
	"Arruda",
	"Colônia Faria"
];
var services = [
	"Montagem de guarda-roupas",
	"Montagem de camas e beliches",
	"Montagem de estantes e racks",
	"Montagem de mesas e cadeiras",
	"Montagem de cômodas",
	"Desmontagem para mudança",
	"Remontagem pós-mudança",
	"Móveis planejados"
];
var MontagemMoveisColombo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de Móveis Colombo | Montador Profissional | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Montagem e desmontagem de móveis em Colombo. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/montagem-moveis-colombo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Montagem de Móveis",
		serviceSlug: "montagem-moveis",
		city: "Colombo",
		citySlug: "colombo",
		icon: Armchair,
		description: "Montagem e desmontagem de móveis em Colombo. Guarda-roupas, camas, estantes, mesas, móveis planejados.",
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
var SplitComponent = MontagemMoveisColombo;
//#endregion
export { SplitComponent as component };
