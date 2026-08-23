import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Settings } from "../_libs/lucide-react.mjs";
import { f as services, u as locations } from "./Header-BjthitoM.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServiceLocationPageTemplate } from "./ServiceLocationPageTemplate-DsOiad9f.mjs";
import { t as assistenciaTecnicaEnrichment } from "./servicoEnrichment-5BJwZTU2.mjs";
import { t as tvSmartFaqs } from "./tvSmartFaqs-YFxtlibo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistencia-tecnica-curitiba-C_ErYvYh.js
var import_jsx_runtime = require_jsx_runtime();
var enrichment = assistenciaTecnicaEnrichment("Curitiba");
var tvFaqs = tvSmartFaqs("Curitiba", {
	conserto: "R$ 299,99",
	trocaTela: "R$ 399,99",
	semImagem: "R$ 249,99",
	wifi: "R$ 99,99"
});
var SITE = "https://www.mestredosservicos.com.br";
var PAGE_URL = `${SITE}/assistencia-tecnica-curitiba`;
var PROVIDER = {
	"@type": "LocalBusiness",
	name: "Mestre dos Serviços",
	url: SITE,
	telephone: "+5541997452053",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Curitiba",
		addressRegion: "PR",
		addressCountry: "BR"
	}
};
var AREA = {
	"@type": "City",
	name: "Curitiba"
};
var tvServiceVariants = [
	{
		name: "Conserto de TV Smart em Curitiba",
		description: "Reparo de TV Smart LED, QLED, OLED e Mini-LED em domicílio. Samsung, LG, Sony, TCL, Philco, Philips, AOC e Panasonic.",
		priceFrom: "299.99"
	},
	{
		name: "Troca de tela de TV Smart em Curitiba",
		description: "Substituição de display quebrado, com manchas ou linhas verticais/horizontais. Mão de obra a partir de R$ 399,99. Peça sob orçamento.",
		priceFrom: "399.99"
	},
	{
		name: "Conserto de TV Smart sem imagem em Curitiba",
		description: "Diagnóstico e reparo de TVs sem imagem — problemas de backlight, fonte, T-CON ou placa principal. Peças originais ou paralelas.",
		priceFrom: "249.99"
	},
	{
		name: "Conserto de TV Smart com problema de Wi-Fi em Curitiba",
		description: "Correção de falhas de conexão Wi-Fi, apps travando, Netflix/YouTube fora do ar, reset de firmware e reconfiguração de rede.",
		priceFrom: "99.99"
	}
].map((s) => ({
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: s.name,
	name: s.name,
	description: s.description,
	provider: PROVIDER,
	areaServed: AREA,
	url: PAGE_URL,
	offers: {
		"@type": "Offer",
		availability: "https://schema.org/InStock",
		priceCurrency: "BRL",
		priceSpecification: {
			"@type": "PriceSpecification",
			priceCurrency: "BRL",
			minPrice: s.priceFrom,
			description: `A partir de R$ ${s.priceFrom.replace(".", ",")}`
		}
	}
}));
var AssistenciaTecnicaCuritiba = () => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Conserto de TV Smart e Assistência Técnica em Curitiba | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Assistência técnica em Curitiba: conserto de TV Smart (Samsung, LG, Sony, TCL), geladeira, máquina de lavar, ar-condicionado. Domicílio, garantia 90 dias. A partir de R$ 99,99."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/assistencia-tecnica-curitiba"
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceLocationPageTemplate, {
		service: "Assistência Técnica",
		serviceSlug: "assistencia-tecnica",
		city: "Curitiba",
		citySlug: "curitiba",
		icon: Settings,
		description: "Conserto de TV Smart (LED/QLED/OLED), geladeira, máquina de lavar, ar-condicionado e ferramentas elétricas em Curitiba. Atendimento em domicílio, peças originais ou paralelas, garantia de 90 dias.",
		services: services["assistencia-tecnica"].services,
		neighborhoods: locations.curitiba.neighborhoods,
		priceTable: enrichment.priceTable,
		processSteps: enrichment.processSteps,
		brands: enrichment.brands,
		differentials: enrichment.differentials,
		testimonials: enrichment.testimonials,
		extraFaqs: [...enrichment.extraFaqs, ...tvFaqs],
		extraSchemas: tvServiceVariants
	})] });
};
var SplitComponent = AssistenciaTecnicaCuritiba;
//#endregion
export { SplitComponent as component };
