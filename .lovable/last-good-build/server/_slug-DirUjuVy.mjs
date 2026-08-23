import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams, t as Link$1 } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { Ot as MapPin, P as ShieldCheck, hr as Award, rn as GraduationCap } from "./_libs/lucide-react.mjs";
import { t as NotFound } from "./_ssr/NotFound-BExdg6E4.mjs";
import { t as tecnicosCategories } from "./_ssr/tecnicosCategories-STPMqZZt.mjs";
import { t as constructionBairros } from "./_ssr/constructionBairros-CzgSFf2y.mjs";
import { t as ConstructionPageTemplate } from "./_ssr/ConstructionPageTemplate-oIT0cA2x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-DirUjuVy.js
var import_jsx_runtime = require_jsx_runtime();
var hub = {
	name: "Técnicos",
	basePath: "/tecnicos",
	related: tecnicosCategories.map((c) => ({
		slug: c.slug,
		serviceName: c.serviceName,
		heroImage: c.heroImage
	}))
};
var TecnicosCategoria = () => {
	const { slug } = useParams();
	const cat = tecnicosCategories.find((c) => c.slug === slug);
	if (!cat) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const cwb = constructionBairros.filter((b) => b.cidade === "Curitiba");
	const sjp = constructionBairros.filter((b) => b.cidade === "São José dos Pinhais");
	const outrosTecnicos = tecnicosCategories.filter((c) => c.slug !== cat.slug);
	const certs = [
		{
			icon: ShieldCheck,
			label: "NR-10 / NR-35 quando aplicável"
		},
		{
			icon: GraduationCap,
			label: "Profissionais com formação técnica (SENAI / cursos livres)"
		},
		{
			icon: Award,
			label: "Garantia escrita de 90 dias em peça e mão de obra"
		}
	];
	const especialidadesSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-background border-t border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display text-xl md:text-2xl font-bold mb-6 text-center",
				children: ["Especialidades e certificações de ", cat.serviceName]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid md:grid-cols-3 gap-4",
				children: certs.map((c, i) => {
					const Icon = c.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-muted/40 border border-border/50 rounded-2xl p-4 flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-foreground",
							children: c.label
						})]
					}, i);
				})
			})]
		})
	});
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
					children: "Atendimento em Curitiba e São José dos Pinhais"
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
							to: `/tecnicos/${cat.slug}/${b.slug}`,
							className: "text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition",
							children: b.bairro
						}, b.slug))
					})] }, g.city))
				})
			]
		})
	});
	const atendemosTambemSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-12 bg-background border-t border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl md:text-2xl font-bold mb-2 text-center",
					children: "Atendemos também em"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground mb-6",
					children: "Outras especialidades técnicas em Curitiba e Região"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/tecnicos",
						className: "text-xs md:text-sm bg-primary/10 text-primary border border-primary/30 hover:bg-primary/15 rounded-full px-3 py-1 transition",
						children: "Todos os técnicos"
					}), outrosTecnicos.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: `/tecnicos/${o.slug}`,
						className: "text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition",
						children: o.serviceName
					}, o.slug))]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConstructionPageTemplate, {
		title: cat.title,
		h1: cat.h1,
		subtitle: cat.subtitle,
		description: cat.description,
		slug: `/tecnicos/${cat.slug}`,
		heroImage: cat.heroImage,
		galleryImages: cat.galleryImages,
		services: cat.services,
		faqs: cat.faqs,
		serviceName: cat.serviceName,
		metaDescription: cat.metaDescription,
		currentSlug: cat.slug,
		hub,
		extraSection: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			especialidadesSection,
			bairrosSection,
			atendemosTambemSection
		] })
	});
};
var SplitComponent = TecnicosCategoria;
//#endregion
export { SplitComponent as component };
