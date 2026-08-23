import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BusinessScopeIndicators-_xGdVA88.js
var import_jsx_runtime = require_jsx_runtime();
/** Indicadores de escopo da página de serviço empresarial — sem números inventados. */
var BusinessScopeIndicators = ({ indicators, tone = "default", className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	"aria-label": "Indicadores de escopo",
	className: cn("grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-sm", className),
	children: indicators.map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("flex items-start gap-2 rounded-lg border px-3 py-2", tone === "onDark" ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground" : "border-border bg-muted/40 text-foreground"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "h-4 w-4 mt-0.5 shrink-0 text-secondary",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "leading-snug",
			children: label
		})]
	}, label))
});
//#endregion
export { BusinessScopeIndicators as t };
