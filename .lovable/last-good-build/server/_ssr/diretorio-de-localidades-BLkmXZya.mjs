import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { r as Header } from "./Header-BjthitoM.mjs";
import { t as Footer } from "./Footer-D89sKhrK.mjs";
import { t as WhatsAppFloat } from "./WhatsAppFloat-BliYtFA5.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as PageBreadcrumbs } from "./PageBreadcrumbs-CscecWpg.mjs";
import { r as SERVICOS_BAIRRO, t as BAIRROS_TOP } from "./bairroServicos-C8VwjGf5.mjs";
import { t as CURATED_BAIRRO_PAGES } from "./areaLinks-BbZVH1Ir.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diretorio-de-localidades-BLkmXZya.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
var CANONICAL = `${SITE}/diretorio-de-localidades`;
/**
* Hub de arquitetura da informação (diretório).
*
* Diferenciação editorial obrigatória (evita canibalização):
*  - /areas-atendidas  → mapa, ETA de deslocamento e conversão direta no WhatsApp.
*  - /diretorio-de-localidades (esta) → índice navegável cidade → bairro → serviço,
*    sem mapa, sem FAQ e sem CTA de orçamento no corpo. Só links internos.
*
* Schemas: apenas BreadcrumbList + CollectionPage/ItemList de navegação. Não
* emite LocalBusiness/FAQPage — essas entidades já existem nas rotas de destino.
*/
var CIDADES = [
	{
		name: "Curitiba",
		slug: "curitiba"
	},
	{
		name: "São José dos Pinhais",
		slug: "sao-jose-dos-pinhais"
	},
	{
		name: "Pinhais",
		slug: "pinhais"
	},
	{
		name: "Colombo",
		slug: "colombo"
	},
	{
		name: "Araucária",
		slug: "araucaria"
	},
	{
		name: "Campo Largo",
		slug: "campo-largo"
	},
	{
		name: "Piraquara",
		slug: "piraquara"
	}
];
var bairrosPorCidade = (citySlug) => BAIRROS_TOP.filter((b) => b.citySlug === citySlug);
var curatedFor = (citySlug, bairroSlug) => Object.entries(CURATED_BAIRRO_PAGES).find(([key]) => {
	const [c, b] = key.split(":");
	return c === citySlug && (b === bairroSlug || `${b}-${citySlug}` === bairroSlug || bairroSlug.startsWith(b));
})?.[1];
var DiretorioLocalidades = () => {
	const cidades = CIDADES.map((c) => ({
		...c,
		bairros: bairrosPorCidade(c.slug)
	})).filter((c) => c.bairros.length > 0);
	const totalRotas = cidades.reduce((acc, c) => acc + c.bairros.length * SERVICOS_BAIRRO.length, 0);
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE}/`
		}, {
			"@type": "ListItem",
			position: 2,
			name: "Diretório de localidades",
			item: CANONICAL
		}]
	};
	const collection = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		"@id": `${CANONICAL}#collection`,
		name: "Diretório de localidades — cidades, bairros e serviços",
		url: CANONICAL,
		description: "Índice de navegação por cidade, bairro e serviço técnico atendido em Curitiba e Região Metropolitana.",
		mainEntity: {
			"@type": "ItemList",
			itemListOrder: "https://schema.org/ItemListOrderAscending",
			numberOfItems: cidades.length,
			itemListElement: cidades.map((c, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: c.name,
				url: `${SITE}/${c.slug}`
			}))
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Diretório de localidades: cidades e bairros | Mestre dos Serviços" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "description",
					content: "Diretório de navegação do Mestre dos Serviços: encontre a página do seu bairro e do serviço técnico em Curitiba, São José dos Pinhais, Pinhais, Colombo e região."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
					rel: "canonical",
					href: CANONICAL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:title",
					content: "Diretório de localidades | Mestre dos Serviços"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:description",
					content: "Índice completo de cidades, bairros e serviços técnicos atendidos em Curitiba e Região Metropolitana."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					property: "og:url",
					content: CANONICAL
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
					type: "application/ld+json",
					children: JSON.stringify({
						"@graph": [breadcrumb, collection].map(({ "@context": _c, ...n }) => n),
						"@context": "https://schema.org"
					})
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-b border-border/40 py-10 md:py-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageBreadcrumbs, { items: [{
								name: "Início",
								href: "/"
							}, { name: "Diretório de localidades" }] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-3xl md:text-4xl font-bold mb-3",
								children: "Diretório de localidades atendidas"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground max-w-3xl",
								children: [
									"Este é o índice de navegação do site: ",
									cidades.length,
									" cidades,",
									" ",
									cidades.reduce((a, c) => a + c.bairros.length, 0),
									" bairros e ",
									totalRotas,
									" páginas de serviço por localidade. Para ver o mapa de cobertura e os tempos estimados de deslocamento, use a página",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: "/areas-atendidas",
										className: "underline font-medium",
										children: "áreas atendidas"
									}),
									"."
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "py-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "container max-w-5xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							"aria-label": "Índice de cidades",
							className: "mb-8 flex flex-wrap gap-2",
							children: cidades.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `#${c.slug}`,
								className: "rounded-full border border-border px-3 py-1.5 text-sm hover:border-primary hover:text-primary",
								children: c.name
							}, c.slug))
						}), cidades.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							id: c.slug,
							className: "mb-12 scroll-mt-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-semibold mb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
										to: `/${c.slug}`,
										className: "hover:text-primary",
										children: c.name
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: [
										c.bairros.length,
										" bairros mapeados · ",
										SERVICOS_BAIRRO.length,
										" serviços por bairro"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "grid gap-6 md:grid-cols-2",
									children: c.bairros.map((b) => {
										const curated = curatedFor(c.slug, b.bairroSlug);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-lg border border-border/60 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-semibold mb-2",
												children: curated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: curated,
													className: "hover:text-primary",
													children: b.bairro
												}) : b.bairro
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "flex flex-wrap gap-x-3 gap-y-1 text-sm",
												children: SERVICOS_BAIRRO.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
													to: `/local/${s.key}-${b.bairroSlug}-${c.slug}`,
													className: "text-muted-foreground underline-offset-2 hover:text-primary hover:underline",
													children: s.label
												}) }, s.key))
											})]
										}, `${c.slug}-${b.bairroSlug}`);
									})
								})
							]
						}, c.slug))]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFloat, {})
		]
	});
};
var SplitComponent = DiretorioLocalidades;
//#endregion
export { SplitComponent as component };
