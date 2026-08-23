import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { hr as Award, pr as BadgeDollarSign, q as Repeat } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BusinessTrustStrip-Ca6WGO2E.js
var import_jsx_runtime = require_jsx_runtime();
var ITEMS = [
	{
		icon: Award,
		text: "Atuação em informática desde 1998"
	},
	{
		icon: BadgeDollarSign,
		text: "Valor informado antes da execução autorizada"
	},
	{
		icon: Repeat,
		text: "Atendimento avulso ou recorrente conforme escopo"
	}
];
/**
* Faixa de autoridade das páginas empresariais: três fatos já aprovados,
* sem prometer SLA, prioridade ou disponibilidade permanente.
*/
var BusinessTrustStrip = ({ tone = "default", className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	"aria-label": "Linha de autoridade",
	className: cn("grid gap-2 sm:grid-cols-3 text-sm", className),
	children: ITEMS.map(({ icon: Icon, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("flex items-start gap-2 rounded-lg border px-3 py-2", tone === "onDark" ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground" : "border-border bg-muted/40 text-foreground"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "h-4 w-4 mt-0.5 shrink-0 text-secondary",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "leading-snug",
			children: text
		})]
	}, text))
});
//#endregion
export { BusinessTrustStrip as t };
