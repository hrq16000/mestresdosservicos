import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { s as WashingMachine } from "../_libs/lucide-react.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-x4785pwV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-maquina-de-lavar-uk07NRVh.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoMaquinaLavar = () => {
	const data = equipmentData["maquina-de-lavar"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Máquina de Lavar Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de máquina de lavar em Curitiba e região. Todas as marcas: Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-maquina-de-lavar"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		icon: WashingMachine,
		description: "Assistência técnica especializada em conserto de máquina de lavar de todas as marcas. Diagnóstico preciso, peças originais e garantia.",
		problems: data.problems,
		brands: data.brands
	})] });
};
var SplitComponent = ConsertoMaquinaLavar;
//#endregion
export { SplitComponent as component };
