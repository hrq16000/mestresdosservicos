import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Tn as Droplets } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/encanador-campo-largo-CMTyeGVR.js
var import_jsx_runtime = require_jsx_runtime();
var EncanadorCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Encanador em Campo Largo | Serviços Hidráulicos | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Encanador em Campo Largo. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/encanador-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Encanador",
		serviceSlug: "hidraulica",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Droplets,
		description: "Serviços hidráulicos profissionais em Campo Largo. Vazamentos, instalação, manutenção com garantia.",
		services: services.hidraulica.services,
		neighborhoods: locations["campo-largo"].neighborhoods
	})] });
};
var SplitComponent = EncanadorCampoLargo;
//#endregion
export { SplitComponent as component };
