import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BusinessContinuityPillars-Dofk3Ibn.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Pilares operacionais do hub empresarial. Cada pilar conduz a uma rota real;
* não descreve serviço novo, plano ou prioridade.
*/
var BusinessContinuityPillars = ({ pillars, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("grid grid-cols-1 sm:grid-cols-2 gap-4", className),
	children: pillars.map(({ icon: Icon, title, items, to, linkLabel }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-border bg-card p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-10 h-10 mb-3 rounded-lg bg-secondary/15 flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-5 w-5 text-primary",
					"aria-hidden": true
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold mb-2",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1 mb-3",
				children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-sm text-muted-foreground",
					children: ["• ", i]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
				to,
				className: "text-sm text-primary underline underline-offset-4",
				children: linkLabel
			})
		]
	}, title))
});
//#endregion
export { BusinessContinuityPillars as t };
