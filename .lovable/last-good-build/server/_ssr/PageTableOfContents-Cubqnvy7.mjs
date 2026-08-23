import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { It as List, Jn as ChevronDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageTableOfContents-Cubqnvy7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Sumário navegável baseado em headings reais da página.
* Recolhível no mobile, sem sticky invasivo, com foco por teclado.
*/
var PageTableOfContents = ({ items, title = "Nesta página", className }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	if (!items.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Sumário da página",
		className: cn("rounded-xl border border-border bg-muted/30 p-4", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setOpen((v) => !v),
				"aria-expanded": open,
				"aria-controls": "page-toc-list",
				className: "md:hidden flex w-full items-center justify-between gap-2 min-h-11 text-sm font-semibold text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
							className: "h-4 w-4 text-secondary",
							"aria-hidden": true
						}),
						" ",
						title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("h-4 w-4 transition-transform", open && "rotate-180"),
					"aria-hidden": true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "hidden md:flex items-center gap-2 text-sm font-semibold text-foreground mb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						className: "h-4 w-4 text-secondary",
						"aria-hidden": true
					}),
					" ",
					title
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				id: "page-toc-list",
				className: cn("gap-x-6 gap-y-1 md:columns-2", open ? "block mt-3" : "hidden md:block"),
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "break-inside-avoid",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${item.id}`,
						className: "block py-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded",
						children: item.label
					})
				}, item.id))
			})
		]
	});
};
//#endregion
export { PageTableOfContents as t };
