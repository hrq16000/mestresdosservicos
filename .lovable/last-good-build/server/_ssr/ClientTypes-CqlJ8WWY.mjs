import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Stethoscope, E as Store, Yt as House, ar as Building2, bn as Factory, ir as Building } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ClientTypes-CqlJ8WWY.js
var import_jsx_runtime = require_jsx_runtime();
var ClientTypes = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-background border-y border-border/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center text-muted-foreground mb-8 font-medium",
				children: "Atendemos todo tipo de cliente"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap justify-center gap-6 md:gap-12",
				children: [
					{
						icon: House,
						label: "Residências"
					},
					{
						icon: Store,
						label: "Lojas"
					},
					{
						icon: Factory,
						label: "Indústrias"
					},
					{
						icon: Building2,
						label: "Escritórios"
					},
					{
						icon: Building,
						label: "Condomínios"
					},
					{
						icon: Stethoscope,
						label: "Clínicas"
					}
				].map((client, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(client.icon, { className: "h-8 w-8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-medium",
						children: client.label
					})]
				}, index))
			})]
		})
	});
};
//#endregion
export { ClientTypes as default };
