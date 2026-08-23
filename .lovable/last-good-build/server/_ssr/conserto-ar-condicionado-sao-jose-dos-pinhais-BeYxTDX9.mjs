import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Sr as AirVent } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BK7qp4qb.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-x4785pwV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-ar-condicionado-sao-jose-dos-pinhais-BeYxTDX9.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoArCondicionadoSaoJose = () => {
	const data = equipmentData["ar-condicionado"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Ar-Condicionado São José dos Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de ar-condicionado em São José dos Pinhais. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-ar-condicionado-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: AirVent,
		description: "Assistência técnica em conserto de ar-condicionado em São José dos Pinhais. Split, janela e inverter.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations["sao-jose-dos-pinhais"].neighborhoods
	})] });
};
var SplitComponent = ConsertoArCondicionadoSaoJose;
//#endregion
export { SplitComponent as component };
