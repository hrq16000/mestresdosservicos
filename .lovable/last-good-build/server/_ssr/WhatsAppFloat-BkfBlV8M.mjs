import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { A as trackWhatsApp } from "./track-BM69EJCD.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-BTYYeDUX.mjs";
import { Ct as MessageCircle } from "../_libs/lucide-react.mjs";
import { t as isHojeAvailableBrasilia } from "./urgencyWindow-kRi43TdX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WhatsAppFloat-BkfBlV8M.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WhatsAppFloat = () => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [hojeOn, setHojeOn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setHojeOn(isHojeAvailableBrasilia());
		const t = setInterval(() => setHojeOn(isHojeAvailableBrasilia()), 6e4);
		return () => clearInterval(t);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed bottom-6 right-6 z-50 flex flex-col items-end gap-1",
		children: [hojeOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "hidden sm:inline-flex items-center gap-1 bg-background/95 backdrop-blur text-[10px] font-semibold text-foreground border border-border/60 rounded-full px-2 py-0.5 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex h-1.5 w-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-[#25D366]" })]
			}), "Atendendo agora"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => {
				trackWhatsApp({
					surface: "float",
					label: "Fale agora — resposta em minutos",
					placement: "float"
				});
				setOpen(true);
			},
			className: "cta-shine flex items-center gap-2 bg-[#25D366] text-primary-foreground px-5 py-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all hover:scale-110 animate-pulse-glow",
			"aria-label": "Falar agora no WhatsApp — orçamento rápido",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-6 w-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline font-semibold",
				children: "Fale agora"
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
		open,
		onOpenChange: setOpen
	})] });
};
//#endregion
export { WhatsAppFloat as t };
