import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams } from "./router-compat-CKnoI-jC.mjs";
import { t as NotFound } from "./NotFound-DAwZfSB0.mjs";
import { t as constructionCategories } from "./constructionCategories-CrkoQ4l8.mjs";
import { t as ConstructionPageTemplate } from "./ConstructionPageTemplate-BYboSUwP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ConstrucaoCategoria-Bi6_wLsB.js
var import_jsx_runtime = require_jsx_runtime();
var ConstrucaoCategoria = () => {
	const { slug } = useParams();
	const cat = constructionCategories.find((c) => c.slug === slug);
	if (!cat) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConstructionPageTemplate, {
		title: cat.title,
		h1: cat.h1,
		subtitle: cat.subtitle,
		description: cat.description,
		slug: `/construcao/${cat.slug}`,
		heroImage: cat.heroImage,
		galleryImages: cat.galleryImages,
		services: cat.services,
		faqs: cat.faqs,
		serviceName: cat.serviceName,
		metaDescription: cat.metaDescription
	});
};
//#endregion
export { ConstrucaoCategoria as default };
