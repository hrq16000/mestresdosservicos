import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { A as trackWhatsApp } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle, Fn as Clock, pr as BadgeDollarSign } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PriceWhatsAppCTA-D84A7-wx.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Reusable CTA bloc displayed on the home and every service / city / bairro page.
* Standardizes the "R$ 99,99 · até 30 minutos · WhatsApp" pattern so the offer
* is presented identically across the entire site (CDC compliant).
*/
var PriceWhatsAppCTA = ({ message, surface = "price_whatsapp_cta", service, city, neighborhood, variant = "section", heading }) => {
	const text = message ?? `Olá! Quero um orçamento de ${service ?? "serviço"}${neighborhood ? ` no ${neighborhood}` : city ? ` em ${city}` : ""}. Atende a partir de R$ 99,99 (até 30 min)?`;
	const href = `https://wa.me/5541997452053?text=${encodeURIComponent(text)}`;
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-3xl flex-col items-center gap-4 rounded-2xl border border-secondary/40 bg-card p-6 text-center shadow-sm md:flex-row md:justify-between md:text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-1",
			children: [
				heading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-primary",
					children: heading
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-2xl font-bold text-foreground",
					children: ["A partir de ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-primary",
						children: "R$ 99,99"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-3 text-sm text-muted-foreground md:justify-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeDollarSign, { className: "h-4 w-4" }), " Preço fixo"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }), " até 30 minutos de serviço"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href,
			target: "_blank",
			rel: "noopener noreferrer",
			"data-cta-tracked": "true",
			onClick: () => trackWhatsApp({
				surface,
				label: "price_whatsapp_cta",
				service,
				city,
				neighborhood
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "hero",
				size: "lg",
				className: "cta-shine gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), "Agendar via WhatsApp"]
			})
		})]
	});
	if (variant === "inline") return inner;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-cta": "price-whatsapp",
		"aria-label": "Orçamento por WhatsApp a partir de R$ 99,99 em até 30 minutos",
		className: "bg-muted/40 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container",
			children: inner
		})
	});
};
//#endregion
export { PriceWhatsAppCTA as t };
