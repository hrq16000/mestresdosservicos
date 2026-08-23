import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Gt as Info } from "../_libs/lucide-react.mjs";
import { i as PRICE_DISCLAIMER_SHORT, r as PRICE_DISCLAIMER } from "./servicePriceCatalog-RRX0FYIL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PriceDisclaimer-C_t7RZvL.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Aviso padronizado de "valor inicial". Toda exibição de preço no site deve
* vir acompanhada deste texto para deixar explícito que o valor final varia
* conforme complexidade, deslocamento e materiais.
*/
var PriceDisclaimer = ({ variant = "full", className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
	className: `flex items-start gap-2 text-xs text-muted-foreground ${className}`,
	"data-testid": "price-disclaimer",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
		className: "h-3.5 w-3.5 mt-0.5 shrink-0",
		"aria-hidden": "true"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: variant === "short" ? PRICE_DISCLAIMER_SHORT : PRICE_DISCLAIMER })]
});
//#endregion
export { PriceDisclaimer as t };
