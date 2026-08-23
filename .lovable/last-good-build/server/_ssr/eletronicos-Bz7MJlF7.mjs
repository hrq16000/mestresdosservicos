import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Mn as Cpu, vr as ArrowRight } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as WhatsAppCTAButton } from "./WhatsAppCTAButton-D3RRJxYX.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as electronicsCategories } from "./electronicsCategories-TiZIcRtx.mjs";
import { n as HubFAQSection, t as HUB_FAQS } from "./hubFaqs-BracBWiE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eletronicos-Bz7MJlF7.js
var import_jsx_runtime = require_jsx_runtime();
var Eletronicos = () => {
	const url = "https://www.mestredosservicos.com.br/eletronicos";
	const itemListSchema = {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Conserto de Eletrônicos em Curitiba",
		itemListElement: electronicsCategories.map((c, i) => ({
			"@type": "ListItem",
			position: i + 1,
			url: `https://www.mestredosservicos.com.br/eletronicos/${c.slug}`,
			name: c.serviceName
		}))
	};
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: "https://www.mestredosservicos.com.br"
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Conserto de Eletrônicos",
			item: url
		}]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de Eletrônicos em Curitiba | Celular, Notebook, TV e Mais" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em Curitiba para celular, notebook, TV, tablet, console, monitor, impressora e placa de vídeo. Diagnóstico rápido e garantia."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "robots",
			content: "index, follow, max-image-preview:large, max-snippet:-1"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Conserto de Eletrônicos em Curitiba | Mestre dos Serviços"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Celular, notebook, TV, tablet, console, monitor, impressora e GPU em Curitiba e Região."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:image",
			content: electronicsCategories[0].heroImage
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(itemListSchema)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(breadcrumb)
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "bg-hero py-16 md:py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-4xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 mx-auto mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "h-8 w-8 text-secondary" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4",
									children: "Conserto de Eletrônicos em Curitiba e Região"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-primary-foreground/85 text-lg mb-6",
									children: "Celular, notebook, TV, tablet, console, monitor, impressora e placa de vídeo — diagnóstico técnico, peças de qualidade e garantia escrita."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppCTAButton, {
									defaultService: "Conserto de Eletrônicos",
									label: "Falar com técnico no WhatsApp",
									variant: "hero",
									size: "lg",
									noticeClassName: "text-primary-foreground/80"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "py-14 bg-background",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "container max-w-6xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl md:text-3xl font-bold mb-8 text-center",
								children: "Categorias de Conserto"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
								children: electronicsCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/eletronicos/${c.slug}`,
									className: "group rounded-2xl overflow-hidden border border-border/60 bg-card shadow-card hover:shadow-lg transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-[4/3] overflow-hidden bg-muted",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: c.heroImage,
											alt: c.serviceName,
											loading: "lazy",
											decoding: "async",
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display font-bold text-lg mb-1",
												children: c.serviceName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted-foreground line-clamp-2",
												children: c.subtitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 mt-3 text-primary text-sm font-medium",
												children: ["Ver detalhes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
											})
										]
									})]
								}, c.slug))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HubFAQSection, {
						faqs: HUB_FAQS.eletronicos,
						subtitle: "Reparo de eletrônicos em bancada em Curitiba e região."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	})] });
};
var SplitComponent = Eletronicos;
//#endregion
export { SplitComponent as component };
