import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { xt as Microwave } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-micro-ondas-CLpFkEZL.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoMicroondas = () => {
	const data = equipmentData["micro-ondas"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Micro-ondas Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de micro-ondas em Curitiba e região. Todas as marcas: Electrolux, Brastemp, Consul, LG, Samsung. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-micro-ondas"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: Microwave,
		description: "Assistência técnica especializada em conserto de micro-ondas de todas as marcas. Diagnóstico preciso, peças originais e garantia.",
		problems: data.problems,
		brands: data.brands
	})] });
};
var SplitComponent = ConsertoMicroondas;
//#endregion
export { SplitComponent as component };
