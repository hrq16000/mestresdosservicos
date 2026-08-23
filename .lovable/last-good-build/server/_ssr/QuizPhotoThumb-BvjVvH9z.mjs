import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Cn as ExternalLink, Jt as ImageOff } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/QuizPhotoThumb-BvjVvH9z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Miniatura resiliente: se a imagem original falhar (404 do bucket privado,
* link expirado, etc.), exibe um placeholder com ícone e mantém o link
* para o usuário abrir/copiar a URL original.
*/
var QuizPhotoThumb = ({ url, alt, className }) => {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: url,
		target: "_blank",
		rel: "noopener noreferrer",
		title: `Imagem indisponível — abrir URL: ${url}`,
		className: `flex items-center justify-center bg-muted text-muted-foreground border border-dashed border-border ${className || ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-0.5 px-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageOff, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: alt || "Foto enviada",
		loading: "lazy",
		onError: () => setFailed(true),
		className
	});
};
//#endregion
export { QuizPhotoThumb as t };
