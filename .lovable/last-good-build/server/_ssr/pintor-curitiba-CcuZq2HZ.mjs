import { t as Helmet } from "./helmet-compat-Bh18Yclf.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { dt as PaintBucket } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BK7qp4qb.mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-ebu8yO7X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pintor-curitiba-CcuZq2HZ.js
var import_jsx_runtime = require_jsx_runtime();
var PintorCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Pintor em Curitiba | Serviços de Pintura | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Pintor em Curitiba. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/pintor-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Pintor",
		serviceSlug: "pintura",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: PaintBucket,
		description: "Serviços de pintura profissional em Curitiba. Residencial, comercial, acabamento de alto padrão.",
		services: services.pintura.services,
		neighborhoods: locations.curitiba.neighborhoods
	})] });
};
var SplitComponent = PintorCuritiba;
//#endregion
export { SplitComponent as component };
