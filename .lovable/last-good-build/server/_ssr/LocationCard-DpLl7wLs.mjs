import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, vr as ArrowRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocationCard-DpLl7wLs.js
var import_jsx_runtime = require_jsx_runtime();
var LocationCard = ({ city, href, neighborhoods }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
		to: href,
		className: "group block bg-card rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center group-hover:bg-secondary transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5 text-primary group-hover:text-secondary-foreground transition-colors" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors",
						children: city
					}),
					neighborhoods && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground text-sm",
						children: [neighborhoods.slice(0, 3).join(", "), neighborhoods.length > 3 && ` +${neighborhoods.length - 3} bairros`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 text-xs font-semibold text-secondary mt-2",
						children: ["Ver serviços", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 group-hover:translate-x-1 transition-transform" })]
					})
				]
			})]
		})
	});
};
//#endregion
export { LocationCard as t };
