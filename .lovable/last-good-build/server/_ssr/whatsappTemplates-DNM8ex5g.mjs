import { t as CAPITAIS_POR_REGIAO } from "./capitaisBrasil-Nrr5mipR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/whatsappTemplates-DNM8ex5g.js
var SERVICE_INTROS = {
	"Elétrica": "Preciso de um *eletricista* para um serviço residencial/comercial.",
	"Hidráulica": "Preciso de um *encanador* para resolver um problema hidráulico.",
	"Pintura": "Gostaria de um orçamento de *pintura* (interna/externa).",
	"Marido de Aluguel": "Preciso de um *marido de aluguel* para pequenos reparos.",
	"Montagem de Móveis": "Preciso de *montagem de móveis* (informe peças se possível).",
	"TI / Informática": "Preciso de *suporte de TI / informática* (computador, rede, formatação).",
	"Assistência Técnica (eletrodomésticos)": "Preciso de *assistência técnica* para eletrodoméstico.",
	"Reparo MacBook / iPhone / Placa de Vídeo": "Preciso de *reparo eletrônico avançado* (MacBook / iPhone / GPU).",
	"CFTV / Câmeras": "Quero um orçamento de *instalação/manutenção de CFTV*."
};
var COVERED_CITIES = [
	"curitiba",
	"são josé dos pinhais",
	"sao jose dos pinhais",
	"pinhais",
	"colombo",
	"araucária",
	"araucaria",
	"campo largo"
];
var isCovered = (city) => COVERED_CITIES.includes(city.trim().toLowerCase());
var CAPITAL_UF = (() => {
	const map = {};
	for (const r of CAPITAIS_POR_REGIAO) for (const c of r.capitais) {
		const key = c.nome.toLowerCase();
		const noAcc = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
		map[key] = c.uf;
		map[noAcc] = c.uf;
	}
	return map;
})();
var ufFor = (city) => {
	const inline = city.match(/\(([A-Z]{2})\)\s*$/);
	if (inline) return inline[1];
	const key = city.replace(/\s*\([A-Z]{2}\)\s*$/, "").trim().toLowerCase();
	const noAcc = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
	return CAPITAL_UF[key] || CAPITAL_UF[noAcc];
};
var cleanCity = (city) => city.replace(/\s*\([A-Z]{2}\)\s*$/, "").trim();
var introForService = (service) => SERVICE_INTROS[service] || "Gostaria de um orçamento.";
var locationLine = (city, neighborhood) => {
	if (!city && !neighborhood) return "";
	const uf = city ? ufFor(city) : void 0;
	const display = city ? cleanCity(city) : "";
	const cityWithUf = display && uf ? `${display}/${uf}` : display;
	const where = neighborhood ? `${neighborhood}, ${cityWithUf || ""}`.replace(/,\s*$/, "") : cityWithUf;
	if (!city) return `*Local:* ${where}`;
	if (isCovered(cleanCity(city))) return `*Local:* ${where} (atendimento presencial)`;
	return `*Local:* ${where} (parceiro local credenciado — valor varia por serviço, deslocamento e atividade)`;
};
//#endregion
export { locationLine as n, introForService as t };
