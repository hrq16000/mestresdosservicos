import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, P as ShieldCheck, Qn as Camera, vr as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as getCasesByService } from "./casesByService-CsOLQB3U.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CasesRelacionadosBlock-oMi4eoT6.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Bloco "Cases relacionados" exibido nas páginas de serviço
* para fechar o loop SEO entre páginas-pai (ex: /eletrica)
* e os cases B2B (antes/depois) que envolveram aquele serviço.
*/
var CasesRelacionadosBlock = ({ service, title, limit = 3 }) => {
	const cases = getCasesByService(service).slice(0, limit);
	if (!cases.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-muted/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between flex-wrap gap-3 mb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5 text-secondary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl md:text-2xl font-bold text-foreground",
						children: title ?? "Cases reais envolvendo este serviço"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
					to: "/cases-b2b",
					className: "text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1",
					children: ["Ver todos os cases ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-3 gap-4",
				children: cases.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-xl border border-border/60 bg-card p-5 hover:shadow-md transition",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-foreground/65 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }),
									" ",
									c.bairro,
									", ",
									c.cidade
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }),
									" ",
									c.garantiaAnos,
									" anos"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold text-foreground mb-1 leading-snug",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
								to: `/facilities/cases/${c.slug}`,
								className: "hover:text-primary",
								children: c.titulo
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/70 line-clamp-3",
							children: c.resumo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
							to: `/facilities/cases/${c.slug}`,
							className: "mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
							children: ["Ver case completo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						})
					]
				}, c.slug))
			})]
		})
	});
};
//#endregion
export { CasesRelacionadosBlock as t };
