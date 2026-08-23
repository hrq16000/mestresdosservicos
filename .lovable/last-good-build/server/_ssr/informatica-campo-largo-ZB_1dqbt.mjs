import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _t as Monitor } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/informatica-campo-largo-Dk7UtUvb.js
var import_jsx_runtime = require_jsx_runtime();
var InformaticaCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica Informática Campo Largo | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em informática em Campo Largo. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/informatica-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica em Informática",
		serviceSlug: "informatica",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Monitor,
		description: "Assistência técnica em informática em Campo Largo. Formatação, upgrades, manutenção, redes Wi-Fi.",
		services: services.informatica.services,
		neighborhoods: locations["campo-largo"].neighborhoods
	})] });
};
var SplitComponent = InformaticaCampoLargo;
//#endregion
export { SplitComponent as component };
