import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Settings } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-GGPKZsFE.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-CKSO9N4y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistencia-tecnica-pinhais-BQdrikBa.js
var import_jsx_runtime = require_jsx_runtime();
var AssistenciaTecnicaPinhais = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em Pinhais. Conserto de eletrodomésticos, linha branca, linha marrom, ferramentas. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/assistencia-tecnica-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica",
		serviceSlug: "assistencia-tecnica",
		city: "Pinhais",
		citySlug: "pinhais",
		icon: Settings,
		description: "Assistência técnica em Pinhais. Conserto de eletrodomésticos, linha branca, linha marrom e ferramentas.",
		services: services["assistencia-tecnica"].services,
		neighborhoods: locations.pinhais.neighborhoods
	})] });
};
var SplitComponent = AssistenciaTecnicaPinhais;
//#endregion
export { SplitComponent as component };
