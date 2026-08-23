import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-Df2_3ClM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BusinessInlineCTA-BeBpcKBD.js
var import_jsx_runtime = require_jsx_runtime();
/** Chamada empresarial intermediária, usando a triagem central existente. */
var BusinessInlineCTA = ({ title, description, label, service, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
	className: cn("rounded-2xl border border-border bg-muted/40 p-6 md:flex md:items-center md:justify-between md:gap-6", className),
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 md:mb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-lg font-bold text-foreground",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground max-w-xl",
			children: description
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
		placement: "mid",
		size: "lg",
		label,
		defaultService: service,
		defaultCity: "Curitiba"
	})]
});
//#endregion
export { BusinessInlineCTA as t };
