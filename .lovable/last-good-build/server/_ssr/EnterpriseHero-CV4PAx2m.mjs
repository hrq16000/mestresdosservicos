import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CrpCI1CI.mjs";
import { ot as Phone } from "../_libs/lucide-react.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as TrustStrip } from "./TrustStrip-ED1kuxAx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EnterpriseHero-BhoqsD5R.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Hero padrão das páginas empresariais (B2B).
* Hierarquia fixa: trilha › eyebrow › H1 › resumo › CTA principal (+ telefone)
* › provas de confiança. Máximo de 2 ações acima da dobra.
*/
var EnterpriseHero = ({ icon: Icon, eyebrow, title, summary, breadcrumbs, ctaService, ctaCity = "Curitiba", ctaLabel, trust, footer, ctaSurface = "enterprise_hero", showActions = true, aside, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
	className: cn("bg-hero py-8 md:py-20", className),
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"aria-label": "Trilha de navegação",
			className: "text-xs text-primary-foreground/70 mb-3 md:mb-4",
			children: breadcrumbs.map((crumb, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				children: " › "
			}), crumb.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
				to: crumb.to,
				className: "hover:underline",
				children: crumb.label
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-current": "page",
				children: crumb.label
			})] }, crumb.label))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-11 h-11 md:w-14 md:h-14 mb-3 md:mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-6 w-6 md:h-7 md:w-7 text-secondary",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-secondary text-xs font-semibold uppercase tracking-wide mb-2",
					children: eyebrow
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-[1.75rem] leading-tight md:text-5xl font-bold text-primary-foreground mb-3 md:mb-4",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-primary-foreground/80 text-[15px] md:text-lg mb-5 md:mb-6 space-y-2 md:space-y-3",
					children: summary
				}),
				showActions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
						placement: "hero",
						variant: "hero",
						size: "xl",
						label: ctaLabel,
						surface: ctaSurface,
						defaultService: ctaService,
						defaultCity: ctaCity,
						noticeClassName: "text-primary-foreground/70"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "xl",
						className: "bg-transparent text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+5541997452053",
							"data-cta-surface": ctaSurface,
							"data-cta-placement": "hero",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								className: "h-4 w-4 mr-2",
								"aria-hidden": true
							}), " WhatsApp"]
						})
					})]
				}),
				aside && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: showActions ? "mt-6" : "",
					children: aside
				}),
				trust ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {
					tone: "onDark",
					className: "mt-8 text-left"
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: footer
				})
			]
		})]
	})
});
//#endregion
export { EnterpriseHero as t };
