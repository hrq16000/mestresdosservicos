import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { A as trackWhatsApp } from "./track-BM69EJCD.mjs";
import { Ct as MessageCircle } from "../_libs/lucide-react.mjs";
import { t as trackB2B } from "./trackB2B-C5DGjBxX.mjs";
import { t as buildB2BWhatsAppLink } from "./whatsappB2B-w_TG_OsH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/B2BWhatsAppCTA-TjrNvQdi.js
var import_jsx_runtime = require_jsx_runtime();
/**
* CTA WhatsApp dedicado B2B — abre direto o WhatsApp com mensagem
* pré-preenchida específica do segmento (sem passar pelo quiz de varejo).
* Usado em /facilities, /facilities/condominios, /garantias,
* /facilities/cases e nas páginas de garantia estendida (15/30 anos).
*/
var B2BWhatsAppCTA = ({ segment, label, city, organization, extra, className, size = "lg", variant = "whatsapp", noticeClassName, surface = "b2b_cta", directWhatsApp = false }) => {
	const resolvedLabel = label ?? (directWhatsApp ? "Falar agora no WhatsApp B2B" : "Abrir chamado B2B (com escopo)");
	const funnelHref = (() => {
		const params = new URLSearchParams({ segment });
		if (city) params.set("city", city);
		if (organization) params.set("org", organization);
		params.set("scroll", "1");
		return `/facilities/abrir-chamado?${params.toString()}`;
	})();
	const waHref = buildB2BWhatsAppLink({
		segment,
		city,
		organization,
		extra
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col items-center gap-1.5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant,
			size,
			className: "gap-2 cta-shine cta-glow",
			"data-testid": "b2b-whatsapp-cta",
			children: directWhatsApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: waHref,
				target: "_blank",
				rel: "noopener noreferrer",
				onClick: () => {
					trackWhatsApp({
						surface: `${surface}_direct`,
						label: resolvedLabel,
						service: `B2B:${segment}`,
						city
					});
					trackB2B({
						event: "b2b_whatsapp_click",
						segment,
						metadata: {
							surface: `${surface}_direct`,
							city,
							organization
						}
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), resolvedLabel]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
				to: funnelHref,
				onClick: () => {
					trackWhatsApp({
						surface: `${surface}_funnel`,
						label: resolvedLabel,
						service: `B2B:${segment}`,
						city
					});
					trackB2B({
						event: "b2b_intake_open",
						segment,
						metadata: {
							surface: `${surface}_funnel`,
							city,
							organization
						}
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), resolvedLabel]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("text-[11px] leading-tight opacity-80 text-center max-w-xs", noticeClassName),
			children: directWhatsApp ? "Atendimento B2B dedicado · respostas em minutos em horário comercial." : "Funil rápido com escopo e protocolo · seguimos no WhatsApp B2B."
		})]
	});
};
//#endregion
export { B2BWhatsAppCTA as t };
