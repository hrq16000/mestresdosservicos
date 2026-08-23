import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Dn as Drill } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-ferramentas-4-JuXIcc.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoFerramentas = () => {
	const data = equipmentData.ferramentas;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Ferramentas Elétricas Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de ferramentas elétricas em Curitiba. Furadeira, serra, lixadeira, parafusadeira. Bosch, Makita, DeWalt. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-ferramentas"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: Drill,
		description: "Assistência técnica especializada em conserto de ferramentas elétricas: furadeira, serra, lixadeira, parafusadeira e mais.",
		problems: data.problems,
		brands: data.brands
	})] });
};
var SplitComponent = ConsertoFerramentas;
//#endregion
export { SplitComponent as component };
