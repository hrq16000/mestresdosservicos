import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Sr as AirVent } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PrecisoTecnicoBanner } from "./PrecisoTecnicoBanner-Bbp5g5GR.mjs";
import { n as equipmentData, t as EquipmentPageTemplate } from "./equipment-BM7p-XOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/conserto-ar-condicionado-KEsKfFz3.js
var import_jsx_runtime = require_jsx_runtime();
var ConsertoArCondicionado = () => {
	const data = equipmentData["ar-condicionado"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Ar-Condicionado Curitiba | Mestre dos Serviços" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "description",
				content: "Conserto de ar-condicionado em Curitiba e região. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
				rel: "canonical",
				href: "https://www.mestredosservicos.com.br/conserto-ar-condicionado"
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container mx-auto px-4 pt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrecisoTecnicoBanner, { variant: "ar-condicionado" })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentPageTemplate, {
			equipment: data.name,
			equipmentSlug: data.slug,
			icon: AirVent,
			description: "Assistência técnica especializada em conserto de ar-condicionado split, janela e inverter. Todas as marcas com garantia.",
			problems: data.problems,
			brands: data.brands
		})
	] });
};
var SplitComponent = ConsertoArCondicionado;
//#endregion
export { SplitComponent as component };
