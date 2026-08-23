import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Qn as Camera } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cftv-pinhais-CkvTPcJs.js
var import_jsx_runtime = require_jsx_runtime();
var CFTVPinhais = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Instalação de Câmeras e CFTV em Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de câmeras e CFTV em Pinhais. Câmeras de segurança, DVR, alarmes, cerca elétrica. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/cftv-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "CFTV e Segurança",
		serviceSlug: "cftv",
		city: "Pinhais",
		citySlug: "pinhais",
		icon: Camera,
		description: "Instalação de câmeras e sistemas de segurança em Pinhais. CFTV, alarmes, cerca elétrica.",
		services: services.cftv.services,
		neighborhoods: locations.pinhais.neighborhoods
	})] });
};
var SplitComponent = CFTVPinhais;
//#endregion
export { SplitComponent as component };
