import { n as BRANDS_BY_NICHE } from "./Header-GGPKZsFE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/serviceCityFaqs-DmGb18GT.js
/**
* Gerador de FAQs dinâmicas para páginas de serviço+cidade (e opcionalmente +marca).
* Foco em buscas long-tail: "marca + conserto", "emergência + cidade", "preço + serviço + cidade".
*
* Usado em ServiceLocationPageTemplate, BairroServicoPage e BrandCityPageTemplate.
*/
var fmt = (s) => s.trim();
function getServiceCityFaqs({ service, city, niche, brand, emergency = true, extraBrands = [] }) {
	const nicheBrands = niche ? BRANDS_BY_NICHE[niche] || [] : [];
	const allBrands = Array.from(/* @__PURE__ */ new Set([...nicheBrands, ...extraBrands])).slice(0, 6);
	const brandList = allBrands.length ? allBrands.join(", ") : "as principais marcas do mercado";
	const faqs = [];
	if (brand) faqs.push({
		q: fmt(`Vocês fazem ${service.toLowerCase()} ${brand} em ${city}?`),
		a: fmt(`Sim. Atendemos ${brand} em ${city} e região metropolitana com técnicos treinados, peças compatíveis e diagnóstico documentado. Orçamento prévio antes de qualquer execução, conforme CDC.`)
	});
	else if (allBrands.length) faqs.push({
		q: fmt(`Quais marcas de ${service.toLowerCase()} vocês atendem em ${city}?`),
		a: fmt(`Trabalhamos com ${brandList} entre outras compatíveis. Se a sua marca não estiver na lista, chame no WhatsApp para confirmarmos o atendimento em ${city}.`)
	});
	faqs.push({
		q: fmt(`Quanto custa ${service.toLowerCase()} ${brand ? brand + " " : ""}em ${city}?`),
		a: fmt(`O atendimento começa em R$ 99,99 (visita + até 30 minutos de mão de obra). Peças e tempo extra são orçados antes da execução, com aceite por escrito conforme o Código de Defesa do Consumidor.`)
	});
	if (emergency) faqs.push({
		q: fmt(`Vocês atendem emergência de ${service.toLowerCase()} em ${city}?`),
		a: fmt(`Sim, mediante disponibilidade. Para urgências em ${city} (vazamentos, queda de energia, falha em equipamento crítico${brand ? ` ${brand}` : ""}), chame no WhatsApp para confirmarmos o prazo de chegada.`)
	});
	faqs.push({
		q: fmt(`Há garantia para ${service.toLowerCase()} ${brand ? brand + " " : ""}em ${city}?`),
		a: fmt(`Sim. Toda mão de obra possui garantia conforme o CDC, com nota e termo de aceite. Peças seguem garantia do fabricante${brand ? ` ${brand}` : ""}.`)
	});
	faqs.push({
		q: fmt(`Atendem todos os bairros de ${city}?`),
		a: fmt(`Sim. Cobrimos todos os bairros de ${city} e cidades vizinhas (região metropolitana de Curitiba). Agendamento pelo WhatsApp para confirmar disponibilidade no mesmo dia.`)
	});
	if (niche && [
		"eletronicos",
		"informatica",
		"cftv",
		"alarmes",
		"interfonia",
		"climatizacao"
	].includes(niche)) faqs.push({
		q: fmt(`Vale mais a pena consertar ou trocar ${brand ? brand + " " : ""}em ${city}?`),
		a: fmt(`Depende do laudo técnico. Fazemos diagnóstico documentado em ${city} e apresentamos as duas opções (conserto x troca) com prós, contras e custo, para você decidir com transparência.`)
	});
	return faqs;
}
/** Helper para gerar o JSON-LD FAQPage pronto para `<script type="application/ld+json">`. */
function buildFaqPageSchema(faqs) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((f) => ({
			"@type": "Question",
			name: f.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.a
			}
		}))
	};
}
//#endregion
export { getServiceCityFaqs as n, buildFaqPageSchema as t };
