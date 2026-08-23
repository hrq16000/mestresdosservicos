import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Settings } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BK7qp4qb.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-ebu8yO7X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistencia-tecnica-campo-largo-CC_w9S6P.js
var import_jsx_runtime = require_jsx_runtime();
var AssistenciaTecnicaCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Assistência Técnica Campo Largo | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em Campo Largo. Conserto de eletrodomésticos, linha branca, linha marrom, ferramentas. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/assistencia-tecnica-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica",
		serviceSlug: "assistencia-tecnica",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Settings,
		description: "Assistência técnica em Campo Largo. Conserto de eletrodomésticos, linha branca, linha marrom e ferramentas.",
		services: services["assistencia-tecnica"].services,
		neighborhoods: locations["campo-largo"].neighborhoods
	})] });
};
var SplitComponent = AssistenciaTecnicaCampoLargo;
//#endregion
export { SplitComponent as component };
