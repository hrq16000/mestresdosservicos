import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { y as trackQrOpen } from "./track-BM69EJCD.mjs";
import { $ as QrCode } from "../_libs/lucide-react.mjs";
import { c as PopoverTrigger, o as Popover, s as PopoverContent } from "./Header-BjthitoM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CtaQrCode-DKCyxVnu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Botão discreto que abre o QR code de um CTA (WhatsApp, ligação ou avaliação).
* O `qrcode` é carregado sob demanda para não pesar no bundle inicial.
*/
var CtaQrCode = ({ value, label = "Abrir QR code", kind = "whatsapp", surface, service, city, neighborhood }) => {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [dataUrl, setDataUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open || dataUrl) return;
		let alive = true;
		(async () => {
			try {
				const url = await (await import("../_libs/qrcode.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default.toDataURL(value, {
					width: 320,
					margin: 1,
					errorCorrectionLevel: "M"
				});
				if (alive) setDataUrl(url);
			} catch {}
		})();
		return () => {
			alive = false;
		};
	}, [
		open,
		value,
		dataUrl
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: (v) => {
			setOpen(v);
			if (v) trackQrOpen({
				label: kind,
				surface,
				service,
				city,
				neighborhood
			});
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "icon",
				"aria-label": label,
				className: "min-h-11 min-w-11 shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "h-5 w-5" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			className: "w-auto p-3 text-center",
			children: [dataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: dataUrl,
				alt: `QR code para ${label}`,
				width: 200,
				height: 200,
				className: "mx-auto rounded"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[200px] w-[200px] animate-pulse rounded bg-muted",
				"aria-hidden": true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-[200px] text-xs text-muted-foreground",
				children: "Aponte a câmera do celular para abrir o atendimento."
			})]
		})]
	});
};
//#endregion
export { CtaQrCode as t };
