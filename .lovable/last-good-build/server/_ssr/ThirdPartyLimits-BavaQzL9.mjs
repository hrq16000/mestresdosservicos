import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Bn as CircleQuestionMark, F as ShieldAlert, Hn as CircleCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ThirdPartyLimits-BavaQzL9.js
var import_jsx_runtime = require_jsx_runtime();
var COLUMNS = [
	{
		key: "canCheck",
		icon: CircleCheck,
		title: "Podemos verificar",
		tone: "border-border bg-card"
	},
	{
		key: "vendorDependent",
		icon: CircleQuestionMark,
		title: "Pode depender do fornecedor",
		tone: "border-border bg-muted/40"
	},
	{
		key: "notWithoutAuth",
		icon: ShieldAlert,
		title: "Não realizamos sem autorização",
		tone: "border-destructive/30 bg-destructive/5"
	}
];
/** Separação de responsabilidade entre técnico, cliente e fornecedor externo. */
var ThirdPartyLimits = ({ canCheck, vendorDependent, notWithoutAuth, moreTo, moreLabel, className }) => {
	const data = {
		canCheck,
		vendorDependent,
		notWithoutAuth
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("space-y-4", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 md:grid-cols-3 gap-4",
			children: COLUMNS.map(({ key, icon: Icon, title, tone }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: cn("rounded-xl border p-5", tone),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-semibold mb-3 flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "h-4 w-4 text-secondary",
							"aria-hidden": true
						}),
						" ",
						title
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1.5",
					children: data[key].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm text-muted-foreground",
						children: ["• ", i]
					}, i))
				})]
			}, key))
		}), moreTo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
				to: moreTo,
				className: "text-primary underline underline-offset-4",
				children: moreLabel ?? moreTo
			})
		})]
	});
};
//#endregion
export { ThirdPartyLimits as t };
