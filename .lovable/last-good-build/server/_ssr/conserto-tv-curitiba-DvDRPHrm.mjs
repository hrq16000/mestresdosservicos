import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { v as Tv } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-GGPKZsFE.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-Bwrl94WI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-tv-curitiba-DvDRPHrm.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoTVCuritiba = () => {
	const data = equipmentData.tv;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV Curitiba | LED, LCD, Smart TV | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de TV em Curitiba. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Todos os bairros. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-tv-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Tv,
		description: "Assistência técnica em conserto de TV LED, LCD e Smart TV em Curitiba. Atendemos todos os bairros.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.curitiba.neighborhoods
	})] });
};
var SplitComponent = ConsertoTVCuritiba;
//#endregion
export { SplitComponent as component };
