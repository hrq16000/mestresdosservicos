import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as Wrench } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/marido-de-aluguel-curitiba-D2VExZRA.js
var import_jsx_runtime = require_jsx_runtime();
var MaridoAluguelCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Marido de Aluguel em Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Marido de aluguel em Curitiba. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/marido-de-aluguel-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Marido de Aluguel",
		serviceSlug: "marido-de-aluguel",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Wrench,
		description: "Serviços de marido de aluguel em Curitiba. Montagem, instalações, reparos com profissionais qualificados.",
		services: services["marido-de-aluguel"].services,
		neighborhoods: locations.curitiba.neighborhoods
	})] });
};
var SplitComponent = MaridoAluguelCuritiba;
//#endregion
export { SplitComponent as component };
