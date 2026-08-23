import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Zap } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-GGPKZsFE.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-CKSO9N4y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eletricista-sao-jose-dos-pinhais-nv3P0FBy.js
var import_jsx_runtime = require_jsx_runtime();
var EletricistaSaoJose = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Eletricista em São José dos Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Eletricista em São José dos Pinhais. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/eletricista-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Eletricista",
		serviceSlug: "eletrica",
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: Zap,
		description: "Serviços elétricos profissionais em São José dos Pinhais. Instalação, manutenção e reparos com garantia.",
		services: services.eletrica.services,
		neighborhoods: locations["sao-jose-dos-pinhais"].neighborhoods
	})] });
};
var SplitComponent = EletricistaSaoJose;
//#endregion
export { SplitComponent as component };
