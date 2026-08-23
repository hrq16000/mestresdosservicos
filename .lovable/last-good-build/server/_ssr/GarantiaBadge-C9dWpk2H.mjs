import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { P as ShieldCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/GarantiaBadge-C9dWpk2H.js
var import_jsx_runtime = require_jsx_runtime();
var TONE = {
	1: "bg-secondary/15 text-primary border-secondary/40",
	3: "bg-secondary/20 text-primary border-secondary/50",
	5: "bg-primary/10 text-primary border-primary/30",
	10: "bg-primary/12 text-primary border-primary/35",
	15: "bg-primary/15 text-primary border-primary/40",
	30: "bg-primary text-primary-foreground border-primary"
};
var GarantiaBadge = ({ anos, cobertura, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: cn("inline-flex items-start gap-3 rounded-xl border px-4 py-3 transition-shadow hover:shadow-sm", TONE[anos], className),
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
		className: "h-6 w-6 mt-0.5 flex-shrink-0",
		"aria-hidden": true
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "font-display font-bold text-sm md:text-base leading-tight",
			children: [
				"Garantia de ",
				anos,
				" ",
				anos === 1 ? "ano" : "anos"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs md:text-sm opacity-90 leading-snug",
			children: cobertura
		})]
	})]
});
//#endregion
export { GarantiaBadge as t };
