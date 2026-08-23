import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PRERENDER_ROUTES } from "./routesManifest-DOQp5X_v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mapa-do-site-qy9o1PC2.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var GROUPS = [
	{
		id: "servicos",
		label: "Serviços",
		match: (p) => p.startsWith("/servicos")
	},
	{
		id: "bairros",
		label: "Bairros atendidos",
		match: (p) => p.startsWith("/bairro") || p.startsWith("/local")
	},
	{
		id: "cidades",
		label: "Cidades e regiões",
		match: (p) => /-(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara)$/.test(p)
	},
	{
		id: "tecnicos",
		label: "Técnicos por especialidade",
		match: (p) => p.startsWith("/tecnicos")
	},
	{
		id: "eletronicos",
		label: "Eletrônicos",
		match: (p) => p.startsWith("/eletronicos") || p.startsWith("/conserto") || p.startsWith("/reparo")
	},
	{
		id: "construcao",
		label: "Construção e reformas",
		match: (p) => p.startsWith("/construcao")
	},
	{
		id: "facilities",
		label: "Facilities e B2B",
		match: (p) => p.startsWith("/facilities")
	},
	{
		id: "conteudo",
		label: "Conteúdo e guias",
		match: (p) => p.startsWith("/blog") || p.startsWith("/guias") || p.startsWith("/problemas") || p.startsWith("/faq") || p.startsWith("/sobre")
	}
];
var MapaDoSite = () => {
	const routes = PRERENDER_ROUTES.filter((r) => r.path !== "/" && !r.path.includes(":") && !r.path.includes("*") && !r.path.startsWith("/admin"));
	const grouped = GROUPS.map((g) => ({
		...g,
		items: routes.filter((r) => g.match(r.path))
	}));
	const claimed = new Set(grouped.flatMap((g) => g.items.map((r) => r.path)));
	const others = routes.filter((r) => !claimed.has(r.path));
	const sections = [...grouped.filter((g) => g.items.length > 0), {
		id: "outras",
		label: "Outras páginas",
		items: others
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Mapa do site | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Índice completo das páginas do Mestre dos Serviços: serviços, bairros de Curitiba e região, técnicos, eletrônicos, construção, facilities e conteúdo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: `${SITE}/mapa-do-site`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "CollectionPage",
						name: "Mapa do site — Mestre dos Serviços",
						url: `${SITE}/mapa-do-site`,
						description: "Índice completo de todas as páginas públicas do Mestre dos Serviços."
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-10 md:py-14 border-b border-border/40",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-4xl font-bold mb-3",
								children: "Mapa do site"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground max-w-2xl",
								children: [
									"Todas as ",
									routes.length,
									" páginas públicas do Mestre dos Serviços, organizadas por tema. Use este índice para chegar direto ao serviço, bairro ou cidade que você procura."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								"aria-label": "Seções do mapa do site",
								className: "mt-6 flex flex-wrap gap-2",
								children: sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `#${s.id}`,
									className: "text-xs font-medium rounded-full border border-border px-3 py-1.5 hover:bg-muted",
									children: [
										s.label,
										" (",
										s.items.length,
										")"
									]
								}, s.id))
							})
						]
					})
				}), sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: s.id,
					className: "py-8 border-b border-border/30 scroll-mt-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl md:text-2xl font-bold mb-4",
							children: s.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2",
							children: s.items.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
									to: r.path,
									className: "text-muted-foreground hover:text-primary hover:underline break-words",
									children: r.title.split("|")[0].trim()
								})
							}, r.path))
						})]
					})
				}, s.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var SplitComponent = MapaDoSite;
//#endregion
export { SplitComponent as component };
