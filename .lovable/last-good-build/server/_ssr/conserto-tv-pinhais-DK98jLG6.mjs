import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { v as Tv } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-tv-pinhais-DK98jLG6.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoTVPinhais = () => {
	const data = equipmentData.tv;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV Pinhais | LED, LCD, Smart TV | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de TV em Pinhais. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-tv-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Pinhais",
		citySlug: "pinhais",
		icon: Tv,
		description: "Assistência técnica em conserto de TV LED, LCD e Smart TV em Pinhais.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.pinhais.neighborhoods
	})] });
};
var SplitComponent = ConsertoTVPinhais;
//#endregion
export { SplitComponent as component };
