import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Link$1 } from "./router-compat-CKnoI-jC.mjs";
import { Qn as Camera, _t as Monitor, dt as PaintBucket, nn as Hammer, r as Wrench, t as Zap, xr as Armchair } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/TopServicesByCitySection-aYdqNFEK.js
var import_jsx_runtime = require_jsx_runtime();
var SERVICES = [
	{
		key: "eletricista",
		label: "Eletricista",
		icon: Zap
	},
	{
		key: "encanador",
		label: "Encanador",
		icon: Wrench
	},
	{
		key: "pintor",
		label: "Pintor",
		icon: PaintBucket
	},
	{
		key: "marido-de-aluguel",
		label: "Marido de Aluguel",
		icon: Hammer
	},
	{
		key: "informatica",
		label: "Informática",
		icon: Monitor
	},
	{
		key: "cftv",
		label: "CFTV",
		icon: Camera
	},
	{
		key: "montagem-moveis",
		label: "Montagem de Móveis",
		icon: Armchair
	}
];
var CITIES = [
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
	}
];
var TopServicesByCitySection = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "servicos-por-cidade",
		className: "py-12 md:py-16 bg-background scroll-mt-20",
		"aria-labelledby": "servicos-cidade-heading",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4",
							children: "Serviços × Bairros"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "servicos-cidade-heading",
							className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3",
							children: "Serviços profissionais em Curitiba e São José dos Pinhais"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground max-w-2xl mx-auto",
							children: "Encontre o profissional ideal para seu bairro. Cobertura completa em Curitiba, RM e parceiros em todo o Brasil."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-8",
					children: SERVICES.map((service) => {
						const Icon = service.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/60 bg-card p-5 md:p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-secondary/20 rounded-xl p-2.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-primary" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-lg md:text-xl font-bold text-foreground",
									children: [service.label, " por cidade"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: CITIES.map((city) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link$1, {
									to: `/${service.key}-${city.slug}`,
									className: "text-sm bg-muted hover:bg-secondary/20 hover:text-primary text-foreground px-3 py-1.5 rounded-lg border border-border/40 transition-colors",
									children: [
										service.label,
										" ",
										city.name
									]
								}, `${service.key}-${city.slug}`))
							})]
						}, service.key);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link$1, {
						to: "/servicos",
						className: "inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold underline underline-offset-4",
						children: "Ver todos os serviços e bairros atendidos →"
					})
				})
			]
		})
	});
};
//#endregion
export { TopServicesByCitySection as default };
