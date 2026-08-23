import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { H as SearchCheck, Ln as ClipboardCheck, x as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EditorialCallout-wkE0rFtc.js
var import_jsx_runtime = require_jsx_runtime();
var PRESETS = {
	verificamos: {
		title: "O que verificamos",
		icon: SearchCheck,
		classes: "border-secondary/40 bg-secondary/10"
	},
	limites: {
		title: "Limites técnicos",
		icon: TriangleAlert,
		classes: "border-amber-500/40 bg-amber-500/10"
	},
	autorizar: {
		title: "Antes de autorizar",
		icon: ClipboardCheck,
		classes: "border-primary/30 bg-primary/5"
	}
};
/** Caixa editorial reutilizável para destacar conteúdo já existente na página. */
var EditorialCallout = ({ variant, title, children, className }) => {
	const preset = PRESETS[variant];
	const Icon = preset.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: cn("rounded-xl border p-4 md:p-5", preset.classes, className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 font-semibold text-foreground mb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "h-4 w-4 text-secondary",
				"aria-hidden": true
			}), title ?? preset.title]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-sm text-foreground/85 leading-relaxed space-y-2",
			children
		})]
	});
};
//#endregion
export { EditorialCallout as t };
