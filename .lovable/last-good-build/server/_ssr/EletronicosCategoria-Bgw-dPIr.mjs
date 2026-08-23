import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Ot as MapPin } from "../_libs/lucide-react.mjs";
import { t as NotFound } from "./NotFound-BExdg6E4.mjs";
import { t as electronicsCategories } from "./electronicsCategories-TiZIcRtx.mjs";
import { t as constructionBairros } from "./constructionBairros-CzgSFf2y.mjs";
import { t as ConstructionPageTemplate } from "./ConstructionPageTemplate-oIT0cA2x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EletronicosCategoria-Bgw-dPIr.js
var import_jsx_runtime = require_jsx_runtime();
var hub = {
	name: "Conserto de Eletrônicos",
	basePath: "/eletronicos",
	related: electronicsCategories.map((c) => ({
		slug: c.slug,
		serviceName: c.serviceName,
		heroImage: c.heroImage
	}))
};
var EletronicosCategoria = () => {
	const { slug } = useParams();
	const cat = electronicsCategories.find((c) => c.slug === slug);
	if (!cat) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const cwb = constructionBairros.filter((b) => b.cidade === "Curitiba");
	const sjp = constructionBairros.filter((b) => b.cidade === "São José dos Pinhais");
	const bairrosSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-muted/40 border-t border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-xl md:text-2xl font-bold mb-2 text-center",
					children: [cat.serviceName, " por bairro"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground mb-6",
					children: "Atendimento técnico em Curitiba e São José dos Pinhais"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid md:grid-cols-2 gap-6",
					children: [{
						city: "Curitiba",
						list: cwb
					}, {
						city: "São José dos Pinhais",
						list: sjp
					}].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-semibold text-foreground mb-3 flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-primary" }),
							" ",
							g.city
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: g.list.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
							to: `/eletronicos/${cat.slug}/${b.slug}`,
							className: "text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition",
							children: b.bairro
						}, b.slug))
					})] }, g.city))
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConstructionPageTemplate, {
		title: cat.title,
		h1: cat.h1,
		subtitle: cat.subtitle,
		description: cat.description,
		slug: `/eletronicos/${cat.slug}`,
		heroImage: cat.heroImage,
		galleryImages: cat.galleryImages,
		services: cat.services,
		faqs: cat.faqs,
		serviceName: cat.serviceName,
		metaDescription: cat.metaDescription,
		currentSlug: cat.slug,
		hub,
		extraSection: bairrosSection
	});
};
//#endregion
export { EletronicosCategoria as default };
