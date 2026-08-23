import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { Ct as MessageCircle, Fn as Clock, Gt as Info, n as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ExitIntentPopup-H0EtfhL0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ExitIntentPopup = () => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const [hasShown, setHasShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (sessionStorage.getItem("exitIntentShown")) {
			setHasShown(true);
			return;
		}
		const handleMouseLeave = (e) => {
			if (e.clientY <= 0 && !hasShown) {
				setIsVisible(true);
				setHasShown(true);
				sessionStorage.setItem("exitIntentShown", "true");
			}
		};
		const timeout = setTimeout(() => {
			document.addEventListener("mouseleave", handleMouseLeave);
		}, 15e3);
		return () => {
			document.removeEventListener("mouseleave", handleMouseLeave);
			clearTimeout(timeout);
		};
	}, [hasShown]);
	const handleClose = () => {
		setIsVisible(false);
	};
	const handleCTA = () => {
		setIsVisible(false);
		window.dispatchEvent(new CustomEvent("mds-open-quiz"));
	};
	if (!isVisible) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("relative w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden", "animate-scale-in"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-primary p-6 text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleClose,
						className: "absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors",
						"aria-label": "Fechar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-7 w-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg font-semibold",
							children: "Antes de sair..."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-bold leading-tight",
						children: "Precisa de um serviço técnico?"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mb-4",
						children: "Nossa equipe está disponível para esclarecer dúvidas e agendar atendimentos conforme sua necessidade e disponibilidade."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-muted/50 rounded-lg p-3 mb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-4 w-4 text-muted-foreground mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Atendimento de segunda a sábado. A disponibilidade pode variar conforme a região e demanda do dia."
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: handleCTA,
							variant: "default",
							size: "lg",
							className: "w-full gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Falar com um atendente"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleClose,
							className: "w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2",
							children: "Continuar navegando"
						})]
					})
				]
			})]
		})
	});
};
//#endregion
export { ExitIntentPopup as default };
