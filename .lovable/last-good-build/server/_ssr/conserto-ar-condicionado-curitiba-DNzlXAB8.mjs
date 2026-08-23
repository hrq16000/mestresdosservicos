import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Sr as AirVent } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-ar-condicionado-curitiba-C86hmhaC.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoArCondicionadoCuritiba = () => {
	const data = equipmentData["ar-condicionado"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Ar-Condicionado Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de ar-condicionado em Curitiba. Split, janela, inverter. LG, Samsung, Electrolux. Todos os bairros. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-ar-condicionado-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "Curitiba",
		citySlug: "curitiba",
		icon: AirVent,
		description: "Assistência técnica em conserto de ar-condicionado em Curitiba. Split, janela e inverter. Atendemos todos os bairros.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations.curitiba.neighborhoods
	})] });
};
var SplitComponent = ConsertoArCondicionadoCuritiba;
//#endregion
export { SplitComponent as component };
