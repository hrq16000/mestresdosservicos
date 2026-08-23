import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Ot as MapPin } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-BIgaEeSE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/NeighborhoodWhatsAppCTA-BMDalGUa.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Bloco de CTAs por bairro: gera um WhatsApp dedicado por bairro,
* propagando `service` + `neighborhood` para o quiz e o tracking.
* Otimiza conversão local e cria sinais de relevância geográfica para SEO.
*/
var NeighborhoodWhatsAppCTA = ({ service, city = "Curitiba", neighborhoods, title, subtitle }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-14 bg-muted/30",
		"aria-label": `Atendimento de ${service} por bairro`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl md:text-3xl font-bold mb-2",
						children: title ?? `${service} por bairro em ${city}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground/70 text-sm md:text-base",
						children: subtitle ?? `Atendimento em até 30 minutos para emergências. Toque no seu bairro e fale com o técnico responsável pela rota.`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
					children: neighborhoods.map((bairro) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-card p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2 text-sm font-medium text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								className: "h-4 w-4 text-secondary",
								"aria-hidden": true
							}), bairro]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
							defaultService: service,
							defaultCity: city,
							defaultNeighborhood: bairro,
							label: "WhatsApp",
							size: "sm",
							placement: "mid",
							surface: `neighborhood_cta:${city}:${bairro}`
						})]
					}, bairro))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center text-xs text-foreground/60 mt-4",
					children: [
						"Não viu seu bairro? Atendemos toda ",
						city,
						" e região metropolitana — chame no WhatsApp."
					]
				})
			]
		})
	});
};
//#endregion
export { NeighborhoodWhatsAppCTA as t };
