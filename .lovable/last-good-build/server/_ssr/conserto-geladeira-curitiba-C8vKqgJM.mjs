import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { J as Refrigerator } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-geladeira-curitiba-6fekrEii.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoGeladeiraCuritiba = () => {
	const data = equipmentData.geladeira;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Geladeira Curitiba | Assistência Técnica | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de geladeira em Curitiba. Brastemp, Consul, Electrolux, Samsung, LG. Atendemos todos os bairros. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-geladeira-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Refrigerator,
		description: "Assistência técnica em conserto de geladeira em Curitiba. Atendemos todos os bairros com diagnóstico preciso e garantia.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.curitiba.neighborhoods
	})] });
};
var SplitComponent = ConsertoGeladeiraCuritiba;
//#endregion
export { SplitComponent as component };
