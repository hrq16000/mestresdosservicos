import { t as BAIRROS_TOP } from "./bairroServicos-C8VwjGf5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/locationSchemas-DgDQuqXh.js
/**
* Pure builders for JSON-LD schemas used by /cidades-atendidas e /bairros-atendidos.
* Extraídos para módulo puro de modo a permitir validação automática (vitest)
* de invariantes de Rich Results — duplicatas, numberOfItems, URLs/âncoras únicas.
*/
var SITE_ORIGIN = "https://www.mestredosservicos.com.br";
var buildCidadesItemList = (cities) => ({
	"@context": "https://schema.org",
	"@type": "ItemList",
	name: "Cidades atendidas — Mestre dos Serviços",
	numberOfItems: cities.length,
	itemListElement: cities.map((c, i) => ({
		"@type": "ListItem",
		position: i + 1,
		url: `${SITE_ORIGIN}${c.href}`,
		name: `${c.name} — ${c.state}`
	}))
});
var buildCidadesBreadcrumb = () => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE_ORIGIN}/`
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Atendimento",
			item: `${SITE_ORIGIN}/locais`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Cidades atendidas",
			item: `${SITE_ORIGIN}/cidades-atendidas`
		}
	]
});
var buildCidadesFaqs = (cities) => cities.flatMap((c) => (c.faq ?? []).map((f) => ({
	q: `${f.q.replace(/\?$/, "")} (${c.name})?`,
	a: f.a
})));
var buildCidadesFaqSchema = (cities) => {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: buildCidadesFaqs(cities).map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
};
var slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
var dedupedBairros = (() => {
	const seen = /* @__PURE__ */ new Set();
	return BAIRROS_TOP.filter((b) => {
		const key = `${b.citySlug}:${b.bairroSlug}`;
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
})();
var buildBairroItemUrl = (b) => `${SITE_ORIGIN}/${b.citySlug}#bairro-${slugify(b.bairro)}`;
var buildBairrosItemList = (bairros = dedupedBairros, limit = 100) => {
	const slice = bairros.slice(0, limit);
	return {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: "Bairros atendidos — Curitiba e Região Metropolitana",
		numberOfItems: bairros.length,
		itemListElement: slice.map((b, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: `${b.bairro} — ${b.cidade}`,
			url: buildBairroItemUrl(b)
		}))
	};
};
var buildBairrosBreadcrumb = () => ({
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Início",
			item: `${SITE_ORIGIN}/`
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Atendimento",
			item: `${SITE_ORIGIN}/locais`
		},
		{
			"@type": "ListItem",
			position: 3,
			name: "Bairros atendidos",
			item: `${SITE_ORIGIN}/bairros-atendidos`
		}
	]
});
var BAIRROS_FAQS = [
	{
		q: "Vocês cobram taxa de deslocamento por bairro?",
		a: "Não. Para bairros de Curitiba, Pinhais, Colombo, São José dos Pinhais, Araucária e Campo Largo já incluímos o deslocamento. A visita técnica é R$ 99,99 (até 30 min) e é 100% abatida do valor final se o serviço for aprovado."
	},
	{
		q: "Como faço para confirmar se atendem meu bairro?",
		a: "Use a busca acima ou filtre pela cidade. Se seu bairro não aparecer na lista, envie uma mensagem pelo WhatsApp — temos rotas conjuntas que cobrem áreas próximas mesmo sem página dedicada."
	},
	{
		q: "Quais serviços estão disponíveis em todos os bairros?",
		a: "Eletricista, encanador, marido de aluguel, pintor, suporte de TI/informática e instalação de CFTV. Para serviços maiores (reformas, projetos elétricos) fazemos orçamento sob medida via WhatsApp."
	},
	{
		q: "Atendem condomínios e empresas no bairro?",
		a: "Sim. Temos rotina com síndicos e gestores prediais em diversos bairros, com plantão, manutenção preventiva e contrato anual. Solicite uma proposta sob medida."
	}
];
var buildBairrosFaqSchema = () => ({
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: BAIRROS_FAQS.map((f) => ({
		"@type": "Question",
		name: f.q,
		acceptedAnswer: {
			"@type": "Answer",
			text: f.a
		}
	}))
});
//#endregion
export { buildCidadesBreadcrumb as a, buildCidadesItemList as c, buildBairrosItemList as i, dedupedBairros as l, buildBairrosBreadcrumb as n, buildCidadesFaqSchema as o, buildBairrosFaqSchema as r, buildCidadesFaqs as s, BAIRROS_FAQS as t };
