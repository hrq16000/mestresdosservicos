import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { J as Refrigerator } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BK7qp4qb.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-x4785pwV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-geladeira-pinhais-DhBaJ1GL.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoGeladeiraPinhais = () => {
	const data = equipmentData.geladeira;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Geladeira Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de geladeira em Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-geladeira-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Pinhais",
		citySlug: "pinhais",
		icon: Refrigerator,
		description: "Assistência técnica em conserto de geladeira em Pinhais. Diagnóstico preciso e garantia no serviço.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.pinhais.neighborhoods
	})] });
};
var SplitComponent = ConsertoGeladeiraPinhais;
//#endregion
export { SplitComponent as component };
