import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Qn as Camera } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cftv-sao-jose-dos-pinhais-6REUhIXc.js
var import_jsx_runtime = require_jsx_runtime();
var CFTVSaoJose = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Instalação de Câmeras CFTV São José dos Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de câmeras e CFTV em São José dos Pinhais. Câmeras de segurança, DVR, alarmes. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/cftv-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "CFTV e Segurança",
		serviceSlug: "cftv",
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: Camera,
		description: "Instalação de câmeras e sistemas de segurança em São José dos Pinhais. CFTV, alarmes.",
		services: services.cftv.services,
		neighborhoods: locations["sao-jose-dos-pinhais"].neighborhoods
	})] });
};
var SplitComponent = CFTVSaoJose;
//#endregion
export { SplitComponent as component };
