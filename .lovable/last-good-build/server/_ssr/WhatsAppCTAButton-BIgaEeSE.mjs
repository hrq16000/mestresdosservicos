import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { A as trackWhatsApp, S as trackQuizOpen } from "./track-BM69EJCD.mjs";
import { t as LazyWhatsAppQuizDialog } from "./LazyWhatsAppQuizDialog-B2uLMCbC.mjs";
import { t as startingCopyFor } from "./serviceStartingCopy-DPk3IH51.mjs";
import { Ct as MessageCircle } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WhatsAppCTAButton-BIgaEeSE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLACEMENT_DEFAULTS = {
	hero: { label: "Solicitar contato pelo WhatsApp" },
	mid: { label: "Agendar via WhatsApp" },
	final: { label: "Solicitar contato pelo WhatsApp" }
};
/**
* Inferência de "page glow" a partir do pathname — usado para variar
* cor + velocidade do halo do CTA por contexto. Mantém a UX consistente
* sem exigir prop em cada call site.
*/
var inferPageGlow = (pathname) => {
	const p = pathname.toLowerCase();
	if (p.includes("premium") || p.includes("macbook") || p.includes("iphone") || p.includes("placa-de-video")) return "premium";
	if (p.includes("eletrica") || p.includes("eletricista")) return "eletrica";
	if (p.includes("hidraulic") || p.includes("encanador")) return "hidraulica";
	if (p.includes("pintura") || p.includes("pintor")) return "pintura";
	if (p.includes("informatica") || p.includes("formatacao") || p.includes("notebook") || p.includes("rede-wifi") || p.includes("backup") || p.includes("recuperacao")) return "informatica";
	if (p.includes("cftv") || p.includes("camera") || p.includes("alarme")) return "cftv";
	if (p.includes("marido")) return "marido";
	if (p.includes("montagem")) return "montagem";
	if (p.includes("conserto") || p.includes("equipament") || p.includes("videogame") || p.includes("tv-")) return "equipamentos";
	return "local";
};
/**
* Botão padrão para qualquer CTA de WhatsApp do site.
* - Abre o quiz de 3 etapas (popup responsivo)
* - Mostra microcopy de aceite dos Termos abaixo do botão
* - Garante que o aceite seja registrado antes do redirecionamento
* - Halo (glow pulse) varia automaticamente conforme a rota atual
*/
var WhatsAppCTAButton = ({ defaultService, defaultCity, defaultNeighborhood, equipmentType, label, variant = "whatsapp", size = "lg", className, noticeClassName, priceHintClassName, containerClassName, icon, showNotice = false, showPriceHint = true, fullWidth = false, placement = "hero", pageGlow, surface = "cta_button" }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const resolvedLabel = label ?? PLACEMENT_DEFAULTS[placement].label;
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		const glow = pageGlow || inferPageGlow(window.location.pathname);
		const root = document.documentElement;
		if (!root.dataset.pageGlow) root.dataset.pageGlow = glow;
	}, [pageGlow]);
	const priceHint = startingCopyFor(defaultService);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex max-w-full flex-col items-center gap-1.5", fullWidth && "w-full", containerClassName),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant,
				size,
				"data-testid": "whatsapp-cta-button",
				"data-cta-placement": placement,
				className: cn("gap-2 cta-shine cta-glow max-w-full whitespace-normal text-balance h-auto min-h-11 py-3", placement === "mid" && "shadow-md", fullWidth && "w-full", className),
				onClick: () => {
					trackWhatsApp({
						surface,
						label: resolvedLabel,
						service: defaultService,
						city: defaultCity,
						neighborhood: defaultNeighborhood,
						equipmentType,
						placement
					});
					trackQuizOpen({
						surface,
						label: resolvedLabel,
						service: defaultService,
						city: defaultCity,
						neighborhood: defaultNeighborhood,
						equipmentType,
						placement
					});
					setOpen(true);
				},
				children: [icon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0",
					children: resolvedLabel
				})]
			}),
			showPriceHint && priceHint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("text-[11px] leading-tight text-center max-w-xs text-muted-foreground", priceHintClassName),
				"data-testid": "cta-price-hint",
				"data-price-hint": "true",
				children: [priceHint.line, ". Valor final varia conforme complexidade, deslocamento e materiais."]
			}),
			showNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("text-[11px] leading-tight opacity-80 text-center max-w-xs", noticeClassName),
				children: [
					"Ao prosseguir você aceita os",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/termos-orcamento-pre-aprovado",
						target: "_blank",
						rel: "noopener",
						className: "underline font-medium",
						children: "Termos e Condições"
					}),
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyWhatsAppQuizDialog, {
				open,
				onOpenChange: setOpen,
				defaultService,
				defaultCity,
				defaultNeighborhood
			})
		]
	});
};
//#endregion
export { WhatsAppCTAButton as t };
