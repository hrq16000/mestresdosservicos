import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Fn as Clock, Yn as Check } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MidPriceCTA-DbWntW98.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Reusable mid-page CTA card that standardizes the
* "R$ 99,99 + 30 minutos + WhatsApp" pattern across every template.
* Visually mirrors PriceSection (the home anchor block) so users see the
* exact same offer on every page.
*
* IMPORTANT: there must be exactly one WhatsAppCTAButton inside this block.
*/
var MidPriceCTA = ({ service, city, neighborhood, heading = "Serviços a partir de", eyebrow = "Atendimento Rápido" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-cta": "mid-price",
		"aria-label": "Agendar serviço a partir de R$ 99,99 pelo WhatsApp",
		className: "py-10 md:py-16 bg-primary relative overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 opacity-10 pointer-events-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 w-72 h-72 bg-secondary rounded-full blur-3xl" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container relative",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-sm font-semibold text-secondary mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), eyebrow]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4",
						children: heading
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
						].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-secondary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-primary-foreground text-left",
								children: b
							})]
						}, b))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
						placement: "mid",
						label: "Agendar Serviço Agora",
						variant: "hero",
						size: "xl",
						defaultService: service,
						defaultCity: city,
						defaultNeighborhood: neighborhood,
						noticeClassName: "text-primary-foreground/70"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary-foreground/50 text-xs mt-6",
						children: "*Taxa de deslocamento pode variar conforme a região. Consulte condições."
					})
				]
			})
		})]
	});
};
//#endregion
export { MidPriceCTA as t };
