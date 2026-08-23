import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Kn as ChevronRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageBreadcrumbs-CscecWpg.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Trilha de navegação visível (o JSON-LD BreadcrumbList é emitido pelas páginas/templates).
*/
var PageBreadcrumbs = ({ items, className = "", tone = "default" }) => {
	if (!items.length) return null;
	const base = tone === "inverted" ? "text-primary-foreground/70" : "text-muted-foreground";
	const active = tone === "inverted" ? "text-primary-foreground" : "text-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "breadcrumb",
		className: `${base} text-xs md:text-sm ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-wrap items-center gap-1",
			children: items.map((item, index) => {
				const isLast = index === items.length - 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-1",
					children: [item.href && !isLast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: item.href,
						className: "hover:underline",
						children: item.name
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: isLast ? `font-medium ${active}` : void 0,
						"aria-current": isLast ? "page" : void 0,
						children: item.name
					}), !isLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						className: "h-3 w-3 opacity-60",
						"aria-hidden": "true"
					})]
				}, `${item.name}-${index}`);
			})
		})
	});
};
//#endregion
export { PageBreadcrumbs as t };
