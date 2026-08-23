import { a as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Cn as ExternalLink, Hn as CircleCheck, x as TriangleAlert } from "../_libs/lucide-react.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { n as CardContent, t as Card } from "./card-C1lk71_d.mjs";
import { t as Badge } from "./badge-DDdsxPGp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/social-debug-C3Vqm-sn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* /social-debug
* Inspeciona meta tags sociais (og:*, twitter:*, canonical, favicon)
* da rota atual e lista rotas-chave para o usuário verificar uma a uma.
* Útil para depurar previews em redes sociais, sem depender de scrapers externos.
*/
var ROUTES_TO_TEST = [
	"/",
	"/precos",
	"/servicos",
	"/eletrica",
	"/hidraulica",
	"/informatica",
	"/cftv",
	"/assistencia-tecnica",
	"/equipamentos/conserto-tv",
	"/curitiba",
	"/sao-jose-dos-pinhais",
	"/pinhais",
	"/colombo",
	"/araucaria",
	"/campo-largo",
	"/bairro/centro-curitiba"
];
var readMeta = () => {
	const get = (sel, attr = "content") => document.head.querySelector(sel)?.getAttribute(attr) || "";
	return {
		title: document.title,
		description: get("meta[name=\"description\"]"),
		canonical: get("link[rel=\"canonical\"]", "href"),
		ogTitle: get("meta[property=\"og:title\"]"),
		ogDescription: get("meta[property=\"og:description\"]"),
		ogImage: get("meta[property=\"og:image\"]"),
		ogUrl: get("meta[property=\"og:url\"]"),
		twitterCard: get("meta[name=\"twitter:card\"]"),
		twitterImage: get("meta[name=\"twitter:image\"]"),
		favicon: get("link[rel=\"icon\"]", "href") || get("link[rel=\"shortcut icon\"]", "href") || get("link[rel=\"apple-touch-icon\"]", "href"),
		hasJsonLd: !!document.head.querySelector("script[type=\"application/ld+json\"]")
	};
};
var Field = ({ label, value, ok, isImage }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-start gap-3 py-2 border-b last:border-b-0",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-0.5",
		children: ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-green-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-amber-500" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 min-w-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs uppercase tracking-wide text-muted-foreground",
				children: label
			}),
			value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm break-all",
				children: value
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm italic text-muted-foreground",
				children: "(ausente)"
			}),
			isImage && value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: value,
				alt: `Preview ${label}`,
				className: "mt-2 max-h-32 rounded border",
				loading: "lazy"
			}) : null
		]
	})]
});
var SocialDebug = () => {
	const [snap, setSnap] = (0, import_react.useState)(null);
	const [tick, setTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const t = setTimeout(() => setSnap(readMeta()), 300);
		return () => clearTimeout(t);
	}, [tick]);
	const json = (0, import_react.useMemo)(() => snap ? JSON.stringify(snap, null, 2) : "", [snap]);
	const downloadJson = () => {
		const blob = new Blob([json], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `social-debug-${location.pathname.replace(/\//g, "_") || "root"}.json`;
		a.click();
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Social Debug | Mestre dos Serviços" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
		name: "robots",
		content: "noindex,nofollow"
	})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1 container py-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl md:text-3xl font-bold",
							children: "Social Debug"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Inspecione meta tags sociais (og:*, twitter:*, canonical, favicon) aplicadas pela rota atual. Abra cada rota da lista para validar individualmente."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setTick((t) => t + 1),
								className: "text-sm px-3 py-1.5 rounded-md border hover:bg-muted",
								children: "Recarregar leitura"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: downloadJson,
								className: "text-sm px-3 py-1.5 rounded-md border hover:bg-muted",
								children: "Exportar JSON"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-semibold",
								children: ["Rota atual: ", location.pathname]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: snap?.hasJsonLd ? "default" : "secondary",
								children: snap?.hasJsonLd ? "JSON-LD presente" : "Sem JSON-LD"
							})]
						}), snap && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Title",
								value: snap.title,
								ok: !!snap.title && snap.title.length < 70
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Description",
								value: snap.description,
								ok: !!snap.description && snap.description.length < 170
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Canonical",
								value: snap.canonical,
								ok: !!snap.canonical
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "og:title",
								value: snap.ogTitle,
								ok: !!snap.ogTitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "og:description",
								value: snap.ogDescription,
								ok: !!snap.ogDescription
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "og:url",
								value: snap.ogUrl,
								ok: !!snap.ogUrl
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "og:image",
								value: snap.ogImage,
								ok: !!snap.ogImage,
								isImage: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "twitter:card",
								value: snap.twitterCard,
								ok: !!snap.twitterCard
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "twitter:image",
								value: snap.twitterImage,
								ok: !!snap.twitterImage,
								isImage: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "favicon",
								value: snap.favicon,
								ok: !!snap.favicon,
								isImage: true
							})
						] })]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-semibold mb-3",
								children: "Rotas para verificar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground mb-3",
								children: [
									"Abra cada rota em uma nova aba e volte aqui (ou navegue dentro do site) para inspecionar. Para validação real do scraper externo, use o",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.opengraph.xyz/",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "underline",
										children: "opengraph.xyz"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm",
								children: ROUTES_TO_TEST.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: r,
									className: "text-primary hover:underline inline-flex items-center gap-1",
									children: [
										r,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })
									]
								}) }, r))
							})
						]
					}) }),
					snap && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold mb-3",
							children: "Snapshot JSON"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "text-xs bg-muted p-3 rounded overflow-x-auto",
							children: json
						})]
					}) })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] });
};
var SplitComponent = SocialDebug;
//#endregion
export { SplitComponent as component };
