import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { xr as Armchair } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { i as montagemMoveisEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-moveis-curitiba-BqjrRs-O.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = montagemMoveisEnrichment("Curitiba");
var neighborhoods = [
	"Centro",
	"Batel",
	"Água Verde",
	"Portão",
	"Bigorrilho",
	"Champagnat",
	"Cabral",
	"Juvevê",
	"Alto da XV",
	"Cristo Rei",
	"Jardim Social",
	"Tarumã",
	"Bacacheri",
	"Boa Vista",
	"Tingui",
	"Atuba",
	"Santa Felicidade",
	"Cascatinha",
	"Mercês",
	"São Francisco",
	"Centro Cívico",
	"Alto da Glória",
	"Rebouças",
	"Prado Velho",
	"Jardim Botânico",
	"Hauer",
	"Boqueirão",
	"Xaxim",
	"Pinheirinho",
	"Capão Raso",
	"Novo Mundo",
	"Fazendinha",
	"Santa Quitéria",
	"Campo Comprido",
	"Mossunguê",
	"Ecoville",
	"Campina do Siqueira",
	"Vila Izabel",
	"Seminário"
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
	"Móveis modulados",
	"Montagem de berços",
	"Montagem de painéis de TV"
];
var MontagemMoveisCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de Móveis Curitiba | Montador Profissional | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas. Atendemos todos os bairros. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/montagem-moveis-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Montagem de Móveis",
		serviceSlug: "montagem-moveis",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Armchair,
		description: "Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas, móveis planejados. Atendemos todos os bairros.",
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
var SplitComponent = MontagemMoveisCuritiba;
//#endregion
export { SplitComponent as component };
