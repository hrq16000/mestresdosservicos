import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { dn as Flame } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-fogao-IcW6Z8cG.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoFogao = () => {
	const data = equipmentData.fogao;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Fogão Curitiba | Cooktop e Forno | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de fogão e cooktop em Curitiba e região. Brastemp, Consul, Electrolux, Atlas. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-fogao"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: Flame,
		description: "Assistência técnica especializada em conserto de fogão e cooktop de todas as marcas. Diagnóstico preciso e garantia.",
		problems: data.problems,
		brands: data.brands
	})] });
};
var SplitComponent = ConsertoFogao;
//#endregion
export { SplitComponent as component };
