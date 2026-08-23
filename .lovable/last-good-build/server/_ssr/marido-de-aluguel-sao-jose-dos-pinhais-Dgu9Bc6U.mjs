import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as Wrench } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-GGPKZsFE.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-CKSO9N4y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marido-de-aluguel-sao-jose-dos-pinhais-Dgu9Bc6U.js
var import_jsx_runtime = require_jsx_runtime();
var MaridoAluguelSaoJose = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Marido de Aluguel em São José dos Pinhais | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Marido de aluguel em São José dos Pinhais. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/marido-de-aluguel-sao-jose-dos-pinhais"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Marido de Aluguel",
		serviceSlug: "marido-de-aluguel",
		city: "São José dos Pinhais",
		citySlug: "sao-jose-dos-pinhais",
		icon: Wrench,
		description: "Serviços de marido de aluguel em São José dos Pinhais. Montagem, instalações, reparos.",
		services: services["marido-de-aluguel"].services,
		neighborhoods: locations["sao-jose-dos-pinhais"].neighborhoods
	})] });
};
var SplitComponent = MaridoAluguelSaoJose;
//#endregion
export { SplitComponent as component };
