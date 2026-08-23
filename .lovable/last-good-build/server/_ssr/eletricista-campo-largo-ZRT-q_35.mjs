import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Zap } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eletricista-campo-largo-ZRT-q_35.js
var import_jsx_runtime = require_jsx_runtime();
var EletricistaCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Eletricista em Campo Largo | Serviços Elétricos | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Eletricista em Campo Largo. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/eletricista-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Eletricista",
		serviceSlug: "eletrica",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Zap,
		description: "Serviços elétricos profissionais em Campo Largo. Instalação, manutenção e reparos com garantia.",
		services: services.eletrica.services,
		neighborhoods: locations["campo-largo"].neighborhoods
	})] });
};
var SplitComponent = EletricistaCampoLargo;
//#endregion
export { SplitComponent as component };
