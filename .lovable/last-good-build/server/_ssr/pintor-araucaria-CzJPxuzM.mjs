import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { dt as PaintBucket } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pintor-araucaria-CCDZj-WR.js
var import_jsx_runtime = require_jsx_runtime();
var PintorAraucaria = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Pintor em Araucária | Serviços de Pintura | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Pintor em Araucária. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/pintor-araucaria"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Pintor",
		serviceSlug: "pintura",
		city: "Araucária",
		citySlug: "araucaria",
		icon: PaintBucket,
		description: "Serviços de pintura profissional em Araucária. Residencial, comercial, acabamento de alto padrão.",
		services: services.pintura.services,
		neighborhoods: locations.araucaria.neighborhoods
	})] });
};
var SplitComponent = PintorAraucaria;
//#endregion
export { SplitComponent as component };
