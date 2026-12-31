import { INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY } from "@/config/informaticaPricing";
import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
/**
 * Microcopy padronizado de "valor inicial" + janela de atendimento por serviço.
 * Fonte única usada pelos CTAs de WhatsApp (por página e por bairro) e pelas
 * mensagens pré-preenchidas, garantindo que preço e prazo digam a mesma coisa
 * em todo o site.
 */

export interface ServiceStartingCopy {
  /** Valor inicial exibido ("a partir de"). */
  from: string;
  /** Janela/prazo de atendimento típico. */
  window: string;
  /** Frase curta pronta para microcopy abaixo do CTA. */
  line: string;
}

const entry = (from: string, window: string): ServiceStartingCopy => ({
  from,
  window,
  line: `Valor inicial ${from} · ${window}`,
});

/** Chaves normalizadas (sem acento, minúsculas) → copy. */
const COPY: Record<string, ServiceStartingCopy> = {
  pintura: entry(
    "R$ 19,99/m² (retoque rápido a partir de R$ 99,99 por até 20 min)",
    "janelas de 2h para reparos pontuais e 24h para ambientes completos",
  ),
  eletrica: entry(
    "R$ 149,99 por ponto (chuveiro, tomada, interruptor ou lâmpada)",
    "demais serviços elétricos a partir de R$ 300; emergência a partir de R$ 500",
  ),
  hidraulica: entry(
    "R$ 99,99 por até 20 min",
    "vazamento ativo com janela de 2h; demais serviços em até 24h",
  ),
  "montagem de moveis": entry("R$ 99,99 por até 20 min", "agendamento em até 24h"),
  "assistencia tecnica": entry("R$ 99,99 (diagnóstico simples; R$ 299,99 para TV, PC e itens acima de R$ 300)", "diagnóstico simples até 24h após a coleta"),
  "ar condicionado": entry("R$ 179,99 por equipamento", "agendamento em até 24h"),
  informatica: entry(INFORMATICA_LOOSE_COPY, INFORMATICA_PACKAGE_COPY),
  "interfone e cftv": entry("R$ 149,99 por ponto", "agendamento em até 24h"),
  "redes e wi-fi": entry("R$ 129,99", "agendamento em até 24h"),
  "marido de aluguel": entry(INSTALLATION_PRICE_COPY, "agendamento a confirmar"),
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

/** Palavras-chave → chave do mapa, para casar nomes livres de serviço. */
const MATCHERS: Array<[RegExp, string]> = [
  [/marido[- ]de[- ]aluguel|varao|cortina|fixacao de quadro|fixacao na parede/, "marido de aluguel"],
  [/pintur|pintor|grafiato|textura|massa corrida/, "pintura"],
  [/eletric|eletrica|tomada|disjuntor|chuveiro eletrico|quadro/, "eletrica"],
  [/hidraul|encanador|vazamento|desentup|caixa d/, "hidraulica"],
  [/montagem|montador|movei/, "montagem de moveis"],
  [/ar.?condicionado|split|pmoc|climatiz/, "ar condicionado"],
  [/informatic|notebook|computador|formata|placa de video|ssd/, "informatica"],
  [/interfone|cftv|camera|porteiro|fechadura/, "interfone e cftv"],
  [/rede|wi.?fi|cabeamento|roteador|mesh|cabo/, "redes e wi-fi"],
  [/marido de aluguel|servicos gerais|pequenos reparos/, "marido de aluguel"],
  [/assistenc|conserto|tv|eletrodomestic|reparo/, "assistencia tecnica"],
];

/** Retorna o copy de valor inicial/janela para um nome livre de serviço. */
export function startingCopyFor(service?: string | null): ServiceStartingCopy | null {
  if (!service) return null;
  const n = normalize(service);
  if (COPY[n]) return COPY[n];
  for (const [re, key] of MATCHERS) {
    if (re.test(n)) return COPY[key];
  }
  return null;
}

/** Linha pronta para a mensagem de WhatsApp pré-preenchida. */
export function whatsappPriceLine(service?: string | null, neighborhood?: string | null): string | null {
  const copy = startingCopyFor(service);
  if (!copy) return null;
  const local = neighborhood ? ` (bairro ${neighborhood})` : "";
  return `Entendi que o valor inicial é ${copy.from}${local}, com ${copy.window}. Sei que o valor final varia conforme complexidade, deslocamento e materiais.`;
}
