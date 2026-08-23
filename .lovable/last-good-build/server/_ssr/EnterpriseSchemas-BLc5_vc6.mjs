import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EnterpriseSchemas-BLc5_vc6.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
/**
* JSON-LD padrão das páginas empresariais: WebPage + BreadcrumbList
* e, quando há FAQ visível, FAQPage. Não substitui o Service da página.
*/
var EnterpriseSchemas = ({ path, name, description, breadcrumbs, faq }) => {
	const url = `${SITE}${path}`;
	const webPage = {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name,
		description,
		url,
		inLanguage: "pt-BR",
		isPartOf: {
			"@type": "WebSite",
			name: "Mestre dos Serviços",
			url: SITE
		}
	};
	const breadcrumbList = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE}/`
		}, ...breadcrumbs.map((c, i) => ({
			"@type": "ListItem",
			position: i + 2,
			name: c.name,
			item: c.path ? `${SITE}${c.path}` : url
		}))]
	};
	const faqPage = faq?.length ? {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faq.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	} : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(webPage)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumbList)
		}),
		faqPage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(faqPage)
		})
	] });
};
//#endregion
export { EnterpriseSchemas as t };
