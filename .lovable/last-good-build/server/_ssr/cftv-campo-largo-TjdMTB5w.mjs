import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Qn as Camera } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-GGPKZsFE.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-CKSO9N4y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cftv-campo-largo-TjdMTB5w.js
var import_jsx_runtime = require_jsx_runtime();
var CFTVCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Instalação de Câmeras e CFTV em Campo Largo | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de câmeras e CFTV em Campo Largo. Câmeras de segurança, DVR, alarmes, cerca elétrica. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/cftv-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "CFTV e Segurança",
		serviceSlug: "cftv",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Camera,
		description: "Instalação de câmeras e sistemas de segurança em Campo Largo. CFTV, alarmes, cerca elétrica.",
		services: services.cftv.services,
		neighborhoods: locations["campo-largo"].neighborhoods
	})] });
};
var SplitComponent = CFTVCampoLargo;
//#endregion
export { SplitComponent as component };
