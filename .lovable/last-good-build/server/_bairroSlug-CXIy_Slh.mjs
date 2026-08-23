import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { a as useParams } from "./_ssr/router-compat-CKnoI-jC.mjs";
import { Fn as Clock, Ot as MapPin, P as ShieldCheck, lr as Bike } from "./_libs/lucide-react.mjs";
import { t as NotFound } from "./_ssr/NotFound-BExdg6E4.mjs";
import { t as electronicsCategories } from "./_ssr/electronicsCategories-TiZIcRtx.mjs";
import { t as constructionBairros } from "./_ssr/constructionBairros-CzgSFf2y.mjs";
import { t as ConstructionPageTemplate } from "./_ssr/ConstructionPageTemplate-oIT0cA2x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_bairroSlug-CXIy_Slh.js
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
var EletronicosCategoriaBairro = () => {
	const { slug, bairroSlug } = useParams();
	const cat = electronicsCategories.find((c) => c.slug === slug);
	const b = constructionBairros.find((x) => x.slug === bairroSlug);
	if (!cat || !b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFound, {});
	const localH1 = `${cat.serviceName} em ${b.bairro}, ${b.cidade}`;
	const localTitle = `${cat.serviceName} em ${b.bairro} - ${b.cidade} | Orçamento grátis`;
	const localDesc = `${cat.serviceName} em ${b.bairro} (${b.cidade}): atendimento técnico rápido, peças de qualidade, garantia escrita e orçamento sem compromisso pelo WhatsApp.`;
	const localMeta = `${cat.serviceName} em ${b.bairro}, ${b.cidade}: técnico próximo, orçamento grátis pelo WhatsApp e garantia de 90 dias em peça e mão de obra.`;
	const localFaqs = [
		{
			q: `Vocês atendem em ${b.bairro}, ${b.cidade}?`,
			a: `Sim, atendemos ${b.bairro} e bairros vizinhos em ${b.cidade}. O serviço pode ser feito em domicílio (quando aplicável) ou na nossa bancada com retirada/entrega combinada.`
		},
		{
			q: `Quanto tempo para o técnico chegar em ${b.bairro}?`,
			a: `Conforme a agenda, o atendimento em ${b.bairro} costuma ocorrer no mesmo dia ou no dia seguinte. Confirme pelo WhatsApp.`
		},
		{
			q: `O orçamento em ${b.bairro} tem custo?`,
			a: `Avaliação inicial pelo WhatsApp é gratuita. Diagnósticos técnicos em bancada podem ter custo simbólico, abatido se o serviço for aprovado.`
		},
		...cat.faqs
	];
	const cityHash = (b.cidade + b.bairro).split("").reduce((s, c) => s + c.charCodeAt(0), 0);
	const variantA = `Em ${b.bairro}, atendemos com técnicos próximos para ${cat.serviceName.toLowerCase()} sem que você precise sair de casa. Avaliamos a peça com diagnóstico transparente, indicamos a melhor solução em custo-benefício e finalizamos o reparo com garantia escrita.`;
	const variantB = `Moradores e empresas de ${b.bairro} (${b.cidade}) já contam com nosso atendimento de ${cat.serviceName.toLowerCase()}. Buscamos o equipamento, fazemos o serviço em bancada equipada e devolvemos pronto, com peças de qualidade e suporte pós-reparo.`;
	const introText = cityHash % 2 === 0 ? variantA : variantB;
	const introSection = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-10 bg-background border-t border-border/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container max-w-4xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-muted/40 border border-border/50 rounded-2xl p-6 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-primary text-sm font-semibold mb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
							" Atendimento local em ",
							b.bairro,
							", ",
							b.cidade
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-xl md:text-2xl font-bold mb-3",
						children: [
							cat.serviceName,
							" próximo a você em ",
							b.bairro
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-sm md:text-base leading-relaxed mb-5",
						children: introText
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-foreground",
									children: [
										"Atendimento em ",
										b.bairro,
										" e bairros vizinhos de ",
										b.cidade,
										"."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Diagnóstico inicial pelo WhatsApp em poucos minutos."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground",
									children: "Garantia escrita de 90 dias em peça e mão de obra."
								})]
							})
						]
					})
				]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConstructionPageTemplate, {
		title: localTitle,
		h1: localH1,
		subtitle: cat.subtitle,
		description: localDesc,
		slug: `/eletronicos/${cat.slug}/${b.slug}`,
		heroImage: cat.heroImage,
		galleryImages: cat.galleryImages,
		services: cat.services,
		faqs: localFaqs,
		serviceName: cat.serviceName,
		metaDescription: localMeta,
		cidade: b.cidade,
		bairro: b.bairro,
		currentSlug: cat.slug,
		hub,
		extraSection: introSection
	});
};
var SplitComponent = EletronicosCategoriaBairro;
//#endregion
export { SplitComponent as component };
