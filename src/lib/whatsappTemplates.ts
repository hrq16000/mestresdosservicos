// Templates de mensagem por serviço, com cidade/bairro dinâmicos.
// Usado pelo WhatsAppQuizDialog para deixar o texto pré-preenchido por especialidade.

const SERVICE_INTROS: Record<string, string> = {
  "Elétrica":
    "Preciso de um *eletricista* para um serviço residencial/comercial.",
  "Hidráulica":
    "Preciso de um *encanador* para resolver um problema hidráulico.",
  "Pintura":
    "Gostaria de um orçamento de *pintura* (interna/externa).",
  "Marido de Aluguel":
    "Preciso de um *marido de aluguel* para pequenos reparos.",
  "Montagem de Móveis":
    "Preciso de *montagem de móveis* (informe peças se possível).",
  "TI / Informática":
    "Preciso de *suporte de TI / informática* (computador, rede, formatação).",
  "Assistência Técnica (eletrodomésticos)":
    "Preciso de *assistência técnica* para eletrodoméstico.",
  "Reparo MacBook / iPhone / Placa de Vídeo":
    "Preciso de *reparo eletrônico avançado* (MacBook / iPhone / GPU).",
  "CFTV / Câmeras":
    "Quero um orçamento de *instalação/manutenção de CFTV*.",
};

import { CAPITAIS_POR_REGIAO } from "@/data/capitaisBrasil";

const COVERED_CITIES = [
  "curitiba",
  "são josé dos pinhais",
  "sao jose dos pinhais",
  "pinhais",
  "colombo",
  "araucária",
  "araucaria",
  "campo largo",
];

const isCovered = (city: string) =>
  COVERED_CITIES.includes(city.trim().toLowerCase());

// Mapa nome→UF para todas as 27 capitais (e variações sem acento).
const CAPITAL_UF: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const r of CAPITAIS_POR_REGIAO) {
    for (const c of r.capitais) {
      const key = c.nome.toLowerCase();
      const noAcc = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      map[key] = c.uf;
      map[noAcc] = c.uf;
    }
  }
  return map;
})();

const ufFor = (city: string) => CAPITAL_UF[city.trim().toLowerCase()] || CAPITAL_UF[city.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")];

export const introForService = (service: string) =>
  SERVICE_INTROS[service] || "Gostaria de um orçamento.";

export const locationLine = (city: string, neighborhood?: string) => {
  if (!city && !neighborhood) return "";
  const uf = city ? ufFor(city) : undefined;
  const cityWithUf = city && uf ? `${city}/${uf}` : city;
  const where = neighborhood ? `${neighborhood}, ${cityWithUf || ""}`.replace(/,\s*$/, "") : cityWithUf;
  if (!city) return `*Local:* ${where}`;
  if (isCovered(city)) {
    return `*Local:* ${where} (atendimento presencial)`;
  }
  return `*Local:* ${where} (parceiro local credenciado — valor varia por serviço, deslocamento e atividade)`;
};
