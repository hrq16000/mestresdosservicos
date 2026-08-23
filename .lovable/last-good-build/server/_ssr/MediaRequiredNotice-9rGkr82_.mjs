import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Qn as Camera, d as Video } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MediaRequiredNotice-9rGkr82_.js
var import_jsx_runtime = require_jsx_runtime();
var STEP_LABEL = {
	contato: "antes de iniciarmos o atendimento",
	quiz: "para acelerar o orçamento e confirmar o atendimento",
	agendamento: "para confirmar o agendamento da visita técnica",
	orcamento: "para gerar o orçamento pré-aprovado"
};
var MEDIA_REQUIRED_HEADLINE = "Envio obrigatório de fotos e vídeos pelo WhatsApp";
var MediaRequiredNotice = ({ step = "contato", className = "" }) => {
	const label = STEP_LABEL[step];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		role: "note",
		"aria-label": MEDIA_REQUIRED_HEADLINE,
		"data-testid": "media-required-notice",
		className: `flex gap-3 rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-100 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 items-center gap-1 pt-0.5",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-4 w-4" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-xs md:text-sm leading-snug",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-semibold",
				children: ["📸🎥 ", MEDIA_REQUIRED_HEADLINE]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-0.5",
				children: [
					"Para todos os serviços (residencial, B2B, Facilities, eletrônicos e premium), o envio de ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "fotos e/ou vídeos curtos" }),
					" pelo WhatsApp é",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "obrigatório" }),
					" ",
					label,
					". Sem as imagens não conseguimos validar o escopo, garantir o preço, nem despachar o técnico."
				]
			})]
		})]
	});
};
//#endregion
export { MediaRequiredNotice as t };
