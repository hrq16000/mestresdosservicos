import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { vr as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ContextualServiceLinks-Cdw2QzRY.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Bloco discreto de links internos contextuais com âncoras variadas.
* Reforça rastreabilidade e distribuição de relevância entre páginas de serviço.
*/
var ContextualServiceLinks = ({ title = "Veja também", links }) => {
	if (!links.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-10 border-t border-border/40 bg-muted/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-lg md:text-xl font-semibold mb-4",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3 sm:grid-cols-2",
				children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: l.to,
					className: "group flex items-start gap-2 rounded-md border border-border/60 bg-card p-3 text-sm transition-colors hover:border-primary/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-foreground",
						children: l.anchor
					}), l.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-muted-foreground",
						children: l.hint
					})] })]
				}) }, l.to + l.anchor))
			})]
		})
	});
};
//#endregion
export { ContextualServiceLinks as t };
