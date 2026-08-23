import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { xr as Armchair } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/montagem-moveis-campo-largo-DIW6VMrj.js
var import_jsx_runtime = require_jsx_runtime();
var neighborhoods = [
	"Centro",
	"Botiatuva",
	"Ferraria",
	"Itaqui",
	"Rondinha",
	"São Silvestre",
	"Três Córregos",
	"Vila Bancária"
];
var services = [
	"Montagem de guarda-roupas",
	"Montagem de camas e beliches",
	"Montagem de estantes e racks",
	"Montagem de mesas e cadeiras",
	"Desmontagem para mudança",
	"Remontagem pós-mudança",
	"Móveis planejados"
];
var MontagemMoveisCampoLargo = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Montagem de Móveis Campo Largo | Montador Profissional | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Montagem e desmontagem de móveis em Campo Largo. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/montagem-moveis-campo-largo"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Montagem de Móveis",
		serviceSlug: "montagem-moveis",
		city: "Campo Largo",
		citySlug: "campo-largo",
		icon: Armchair,
		description: "Montagem e desmontagem de móveis em Campo Largo. Guarda-roupas, camas, estantes, mesas, móveis planejados.",
		services,
		neighborhoods
	})] });
};
var SplitComponent = MontagemMoveisCampoLargo;
//#endregion
export { SplitComponent as component };
