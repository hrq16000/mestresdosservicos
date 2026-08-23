import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SupportModelComparison-BLHQL5_L.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Comparação avulso × recorrente. Cards no mobile, grid pareado no desktop.
* Não expõe plano, mensalidade, SLA ou promessa de suporte ilimitado.
*/
var SupportModelComparison = ({ models, note, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: cn("space-y-4", className),
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-1 md:grid-cols-2 gap-4",
		children: models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-xl border border-border bg-card p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-semibold text-lg mb-1",
					children: m.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-3",
					children: m.summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5",
					children: m.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm text-muted-foreground",
						children: ["• ", i]
					}, i))
				})
			]
		}, m.title))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground",
		children: note
	})]
});
//#endregion
export { SupportModelComparison as t };
