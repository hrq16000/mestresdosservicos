import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { s as WashingMachine } from "../_libs/lucide-react.mjs";
import { u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-maquina-de-lavar-sao-jose-dos-pinhais-DFiiJUKO.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoMaquinaLavarSaoJose = () => {
	const data = equipmentData["maquina-de-lavar"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Máquina de Lavar São José dos Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Conserto de máquina de lavar em São José dos Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/conserto-maquina-de-lavar-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
		equipment: data.name,
		equipmentSlug: data.slug,
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: WashingMachine,
		description: "Assistência técnica em conserto de máquina de lavar em São José dos Pinhais. Diagnóstico preciso e garantia.",
		problems: data.problems,
		brands: data.brands,
		neighborhoods: locations["sao-jose-dos-pinhais"].neighborhoods
	})] });
};
var SplitComponent = ConsertoMaquinaLavarSaoJose;
//#endregion
export { SplitComponent as component };
