import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Sr as AirVent } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-GGPKZsFE.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-Bwrl94WI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-ar-condicionado-pinhais-czNH2Ufv.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoArCondicionadoPinhais = () => {
	const data = equipmentData["ar-condicionado"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Ar-Condicionado Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de ar-condicionado em Pinhais. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-ar-condicionado-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Pinhais",
		citySlug: "pinhais",
		icon: AirVent,
		description: "Assistência técnica em conserto de ar-condicionado em Pinhais. Split, janela e inverter.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.pinhais.neighborhoods
	})] });
};
var SplitComponent = ConsertoArCondicionadoPinhais;
//#endregion
export { SplitComponent as component };
