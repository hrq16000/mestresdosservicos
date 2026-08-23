import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { Bt as Layers } from "../_libs/lucide-react.mjs";
import { t as Helmet } from "../_libs/react-helmet-async+[...].mjs";
import { t as ServicePageTemplate } from "./ServicePageTemplate-D_gZ5z6D.mjs";
import { t as pillarContent } from "./pillarServices-nt9kBkcA.mjs";
import { t as CasesRelacionadosBlock } from "./CasesRelacionadosBlock-oMi4eoT6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Drywall-TdQ1YxhB.js
var import_jsx_runtime = require_jsx_runtime();
var Drywall = () => {
	const services = [
		"Divisórias internas em drywall (Knauf, Placo, Gypsum)",
		"Forro liso e rebaixado com sanca de LED",
		"Painéis ripados decorativos",
		"Nichos, prateleiras e fechamento de viga",
		"Isolamento acústico com lã de rocha/vidro",
		"Shafts e casa de máquinas para ar-condicionado",
		"Acabamento com massa corrida pronto para pintura",
		"Reparos em drywall existente",
		"Forro acústico para home theater",
		"Projetos comerciais (lojas, salas, consultórios)",
		"Atendimento em Curitiba e RM",
		"Orçamento por m² ou por escopo fechado"
	];
	const relatedLinks = [
		{
			label: "Pintura Profissional",
			href: "/pintura"
		},
		{
			label: "Elétrica Profissional",
			href: "/eletrica"
		},
		{
			label: "Marido de Aluguel",
			href: "/marido-de-aluguel"
		},
		{
			label: "Atendimento em Curitiba",
			href: "/curitiba"
		},
		{
			label: "Atendimento em São José dos Pinhais",
			href: "/sao-jose-dos-pinhais"
		},
		{
			label: "Atendimento em Pinhais",
			href: "/pinhais"
		}
	];
	const rich = pillarContent["drywall"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Helmet, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "Drywall em Curitiba: Divisórias, Forro e Sancas | Mestre dos Serviços" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			name: "description",
			content: "Instalação de drywall em Curitiba e RM: divisórias, forro rebaixado, sancas de LED, painéis ripados e isolamento acústico. Knauf, Placo, Gypsum. WhatsApp."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:url",
			content: "https://www.mestredosservicos.com.br/drywall"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:title",
			content: "Drywall em Curitiba: Divisórias, Forro e Sancas"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			property: "og:description",
			content: "Drywall residencial e comercial em Curitiba e RM: divisórias, forro rebaixado, sancas de LED, isolamento acústico. Knauf, Placo, Gypsum."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			rel: "canonical",
			href: "https://www.mestredosservicos.com.br/drywall"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Início",
						item: "https://www.mestredosservicos.com.br/"
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Serviços",
						item: "https://www.mestredosservicos.com.br/servicos"
					},
					{
						"@type": "ListItem",
						position: 3,
						name: "Drywall",
						item: "https://www.mestredosservicos.com.br/drywall"
					}
				]
			})
		})
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicePageTemplate, {
		title: "Drywall: Divisórias, Forro e Sancas em Curitiba",
		subtitle: "Knauf, Placo e Gypsum com acabamento pronto para pintura",
		description: "Drywall residencial e comercial em Curitiba e RM com isolamento acústico, sancas de LED e acabamento profissional.",
		icon: Layers,
		services,
		relatedLinks,
		longIntro: rich.longIntro,
		howToSteps: rich.howToSteps,
		included: rich.included,
		notIncluded: rich.notIncluded,
		priceTable: rich.priceTable,
		faqs: rich.faqs,
		aggregateRating: rich.aggregateRating,
		extraSections: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CasesRelacionadosBlock, { service: "/drywall" }),
		schemaData: {
			serviceName: "Drywall",
			serviceDescription: "Instalação de drywall, forro, sancas e painéis ripados em Curitiba e RM.",
			serviceUrl: "https://www.mestredosservicos.com.br/drywall",
			serviceType: "HomeAndConstructionBusiness"
		}
	})] });
};
//#endregion
export { Drywall as default };
