import { a as __toESM, r as __exportAll } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-BTYYeDUX.mjs";
import { Ct as MessageCircle, Fn as Clock, Yn as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PriceSection-BrreH6P6.js
var PriceSection_BrreH6P6_exports = /* @__PURE__ */ __exportAll({
	n: () => PriceSection_exports,
	t: () => PriceSection
});
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PriceSection_exports = /* @__PURE__ */ __exportAll$1({ default: () => PriceSection });
var PriceSection = () => {
	const [waOpen, setWaOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "py-10 md:py-16 bg-primary relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 opacity-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-72 h-72 bg-secondary rounded-full blur-3xl" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container relative",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-4xl mx-auto text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-sm font-semibold text-secondary mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), "Atendimento Rápido"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
							children: "Serviços a partir de"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-6xl md:text-8xl font-bold text-secondary",
								children: "R$ 99,99"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-primary-foreground/80 text-lg mt-2",
								children: "até 30 minutos de serviço"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 md:grid-cols-3 gap-3 mb-8 max-w-2xl mx-auto",
							children: [
								"Diagnóstico inicial incluso",
								"Profissional qualificado",
								"Ferramentas inclusas",
								"Garantia no serviço",
								"Atendimento imediato",
								"Sem taxa de deslocamento*"
							].map((benefit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "card-lift flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-primary-foreground",
									children: benefit
								})]
							}, index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "hero",
							size: "xl",
							className: "cta-shine gap-2",
							onClick: () => setWaOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Agendar Serviço Agora"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-primary-foreground/60 text-xs mt-3",
							children: [
								"Ao prosseguir você aceita os",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: "/termos-orcamento-pre-aprovado",
									className: "underline",
									children: "Termos e Condições"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/50 text-xs mt-6",
							children: "*Taxa de deslocamento pode variar conforme a região. Consulte condições."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-primary-foreground/40 text-xs mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: "/termos-orcamento-pre-aprovado",
								className: "underline hover:text-primary-foreground/60 transition-colors",
								children: "*Consulte os termos de orçamento pré-aprovado"
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
				open: waOpen,
				onOpenChange: setWaOpen
			})
		]
	});
};
//#endregion
export { PriceSection_BrreH6P6_exports as n, PriceSection as t };
