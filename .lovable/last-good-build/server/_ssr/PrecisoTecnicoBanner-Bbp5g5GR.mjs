import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { o as trackClick } from "./track-BM69EJCD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PrecisoTecnicoBanner-Bbp5g5GR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SITE_URL = "https://precisodeumtecnico.com";
var ALT_BY_VARIANT = {
	default: "Banner Preciso de um Técnico — assistência técnica 24h via WhatsApp",
	informatica: "Banner Preciso de um Técnico — informática, notebooks e PCs",
	cftv: "Banner Preciso de um Técnico — CFTV, câmeras e monitoramento",
	eletrica: "Banner Preciso de um Técnico — elétrica residencial e comercial",
	"ar-condicionado": "Banner Preciso de um Técnico — ar-condicionado, split e geladeiras"
};
function fileSlug(variant) {
	return variant === "default" ? "preciso-de-um-tecnico" : `preciso-de-um-tecnico-${variant}`;
}
function PrecisoTecnicoBanner({ variant = "default", className = "", mobilePreset = "snug", showCta = true, href = SITE_URL }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	const slug = fileSlug(variant);
	const gif = `/banners/${slug}.gif`;
	`${slug}`;
	const gif640 = `/banners/${slug}-640.gif`;
	const png640 = `/banners/${slug}-640.png`;
	const alt = ALT_BY_VARIANT[variant];
	const baseImg = "block w-full max-w-full rounded-2xl shadow-lg ring-1 ring-border/40 transition-transform duration-300 group-hover:scale-[1.01] bg-[#0b1d3a]";
	const imgClass = mobilePreset === "letterbox" ? `${baseImg} h-[120px] min-[360px]:h-[140px] min-[400px]:h-[160px] sm:h-auto object-contain` : mobilePreset === "snug" ? `${baseImg} h-[110px] min-[340px]:h-[125px] min-[380px]:h-[140px] min-[440px]:h-[160px] sm:h-auto object-contain` : mobilePreset === "compact" ? `${baseImg} h-auto min-h-[96px] object-cover` : `${baseImg} h-auto`;
	const useAspect = mobilePreset === "auto" || mobilePreset === "compact";
	const handleClick = () => {
		trackClick({
			event: "preciso_tecnico_banner_click",
			category: "conversion",
			label: variant,
			page: typeof window !== "undefined" ? window.location.pathname : void 0
		});
	};
	const fallback = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "img",
		"aria-label": alt,
		className: "w-full max-w-full rounded-2xl shadow-lg ring-1 ring-border/40 bg-gradient-to-br from-[#0b1d3a] to-[#163763] text-white flex items-center justify-between gap-3 px-4 py-5 sm:py-6",
		style: {
			aspectRatio: "1200 / 400",
			minHeight: 110
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] sm:text-xs font-semibold tracking-wide text-emerald-300 uppercase truncate",
					children: "Assistência Técnica"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base sm:text-2xl font-bold leading-tight truncate",
					children: "Preciso de um Técnico?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] sm:text-sm text-slate-300 truncate",
					children: "PrecisoDeUmTecnico.com"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "shrink-0 rounded-full bg-emerald-500 text-emerald-950 font-bold px-3 py-2 text-xs sm:text-sm shadow",
			children: "Falar agora ›"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `w-full max-w-full my-6 overflow-hidden ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href,
			target: "_blank",
			rel: "noopener noreferrer sponsored",
			"aria-label": "Acessar PrecisoDeUmTecnico.com — assistência técnica",
			onClick: handleClick,
			className: "relative block group focus:outline-hidden focus:ring-4 focus:ring-primary/40 rounded-2xl w-full max-w-full",
			"data-track": "banner-preciso-tecnico",
			"data-variant": variant,
			children: [
				failed ? fallback : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("picture", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
						media: "(max-width: 640px)",
						srcSet: gif640,
						type: "image/gif"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
						srcSet: gif,
						type: "image/gif"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: gif,
						srcSet: `${gif640} 640w, ${gif} 1200w`,
						sizes: "(max-width: 640px) 100vw, 1200px",
						alt,
						width: 1200,
						height: 400,
						loading: "lazy",
						decoding: "async",
						onError: () => setFailed(true),
						className: imgClass,
						style: useAspect ? { aspectRatio: "1200 / 400" } : void 0
					})
				] }),
				showCta && !failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 inline-flex items-center gap-1 rounded-full bg-emerald-500 text-emerald-950 font-bold shadow-lg ring-2 ring-white/30 px-3 py-1.5 text-[11px] sm:px-5 sm:py-2.5 sm:text-sm whitespace-nowrap max-w-[92%] truncate",
					children: "Preciso de um Técnico ›"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("noscript", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: png640,
					alt,
					width: 1200,
					height: 400,
					className: "w-full h-auto rounded-2xl max-w-full"
				}) })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-muted-foreground mt-2 text-center",
			children: [
				"Parceiro:",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href,
					target: "_blank",
					rel: "noopener noreferrer",
					onClick: handleClick,
					className: "underline hover:text-primary",
					children: "PrecisoDeUmTecnico.com"
				})
			]
		})]
	});
}
//#endregion
export { PrecisoTecnicoBanner as t };
