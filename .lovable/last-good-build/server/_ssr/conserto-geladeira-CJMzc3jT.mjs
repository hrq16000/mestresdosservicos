import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { J as Refrigerator } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-geladeira-z-nfSahe.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoGeladeira = () => {
	const data = equipmentData.geladeira;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Geladeira Curitiba e Região | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de geladeira em Curitiba e região. Todas as marcas: Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-geladeira"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: Refrigerator,
		description: "Assistência técnica especializada em conserto de geladeira de todas as marcas. Diagnóstico preciso, peças originais e garantia no serviço.",
		problems: data.problems,
		brands: data.brands
	})] });
};
var SplitComponent = ConsertoGeladeira;
//#endregion
export { SplitComponent as component };
