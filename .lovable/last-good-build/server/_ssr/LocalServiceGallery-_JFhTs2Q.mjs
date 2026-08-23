import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as montagem_moveis_default, i as marido_aluguel_default, n as eletrica_default, o as pintura_default, r as hidraulica_default, t as cftv_default } from "./montagem-moveis-BPBdO4VV.mjs";
import { t as informatica_default } from "./informatica-RVNuC3jE.mjs";
import { t as assistencia_tecnica_default } from "./assistencia-tecnica-CTN40POh.mjs";
import { t as getImageCredit } from "./imageCredits-0lMdiBxV.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocalServiceGallery-_JFhTs2Q.js
var import_jsx_runtime = require_jsx_runtime();
var SITE = "https://www.mestredosservicos.com.br";
/** Fotos reais de atendimentos, reutilizáveis em páginas locais sem imagem. */
var LOCAL_GALLERY = [
	{
		src: eletrica_default,
		file: "eletrica.jpg",
		label: "Elétrica",
		caption: "Instalação e reparo elétrico com técnico certificado"
	},
	{
		src: hidraulica_default,
		file: "hidraulica.jpg",
		label: "Hidráulica",
		caption: "Vazamentos, registros e desentupimento"
	},
	{
		src: marido_aluguel_default,
		file: "marido-aluguel.jpg",
		label: "Marido de aluguel",
		caption: "Pequenos reparos e ajustes residenciais"
	},
	{
		src: montagem_moveis_default,
		file: "montagem-moveis.jpg",
		label: "Montagem de móveis",
		caption: "Montagem e fixação de móveis planejados"
	},
	{
		src: pintura_default,
		file: "pintura.jpg",
		label: "Pintura",
		caption: "Pintura interna e externa com acabamento"
	},
	{
		src: informatica_default,
		file: "informatica.jpg",
		label: "Informática",
		caption: "Suporte de TI, redes e computadores"
	},
	{
		src: cftv_default,
		file: "cftv.jpg",
		label: "CFTV",
		caption: "Instalação e manutenção de câmeras"
	},
	{
		src: assistencia_tecnica_default,
		file: "assistencia-tecnica.jpg",
		label: "Assistência técnica",
		caption: "Diagnóstico e reparo de equipamentos"
	}
];
var LocalServiceGallery = ({ city, neighborhood, count = 6, title, description, className = "py-12 bg-muted/30 border-t border-border/40" }) => {
	const where = neighborhood ? `${neighborhood}, ${city}` : city;
	const items = LOCAL_GALLERY.slice(0, count);
	const imageSchema = {
		"@context": "https://schema.org",
		"@graph": items.map((item) => {
			const credit = getImageCredit(item.file);
			return {
				"@type": "ImageObject",
				contentUrl: `${SITE}${item.src}`,
				url: `${SITE}${item.src}`,
				name: `${item.label} em ${where}`,
				caption: `${item.label} em ${where} — ${item.caption}`,
				description: item.caption,
				width: 640,
				height: 427,
				creditText: credit?.credit,
				license: credit?.licenseUrl,
				acquireLicensePage: credit?.licenseUrl,
				copyrightNotice: credit?.credit,
				creator: {
					"@type": "Organization",
					name: "Mestre dos Serviços"
				}
			};
		})
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className,
		"aria-labelledby": "galeria-local-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helmet, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify(imageSchema)
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container max-w-5xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "galeria-local-heading",
					className: "font-display text-2xl md:text-3xl font-bold text-center mb-3",
					children: title || `Serviços que executamos em ${where}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-sm text-muted-foreground max-w-2xl mx-auto mb-8",
					children: description || `Fotos de atendimentos reais da equipe Mestre dos Serviços. O mesmo padrão de execução é aplicado em ${where}.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-3 gap-4",
					children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "overflow-hidden rounded-xl border border-border/60 bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.src,
							alt: `${item.label} em ${where} — ${item.caption}`,
							loading: "lazy",
							decoding: "async",
							width: 640,
							height: 427,
							className: "w-full h-36 md:h-44 object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-sm font-semibold text-foreground",
									children: [
										item.label,
										" em ",
										neighborhood || city
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground leading-snug",
									children: item.caption
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block mt-1 text-[10px] text-muted-foreground/80",
									children: [
										"Foto: ",
										getImageCredit(item.file)?.credit,
										" · ",
										getImageCredit(item.file)?.license
									]
								})
							]
						})]
					}, item.label))
				})
			]
		})]
	});
};
//#endregion
export { LocalServiceGallery as t };
