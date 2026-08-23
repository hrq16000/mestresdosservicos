import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _t as Monitor } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BK7qp4qb.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-ebu8yO7X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/informatica-araucaria-CHT90m7Z.js
var import_jsx_runtime = require_jsx_runtime();
var InformaticaAraucaria = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica Informática Araucária | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em informática em Araucária. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/informatica-araucaria"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica em Informática",
		serviceSlug: "informatica",
		city: "Araucária",
		citySlug: "araucaria",
		icon: Monitor,
		description: "Assistência técnica em informática em Araucária. Formatação, upgrades, manutenção, redes Wi-Fi.",
		services: services.informatica.services,
		neighborhoods: locations.araucaria.neighborhoods
	})] });
};
var SplitComponent = InformaticaAraucaria;
//#endregion
export { SplitComponent as component };
