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
    "R$ 19,99/m² (retoque rápido a partir de R$ 99,99 por até 30 min)",
    "janelas de 2h para reparos pontuais e 24h para ambientes completos",
  ),
  eletrica: entry(
    "R$ 99,99 por até 30 min",
    "serviços rápidos em até 30 min, emergências com janela de 2h e plantão 24h",
  ),
  hidraulica: entry(
    "R$ 99,99 por até 30 min",
    "vazamento ativo com janela de 2h; demais serviços em até 24h",
  ),
  "montagem de moveis": entry("R$ 99,99 por até 30 min", "agendamento em até 24h"),
  "assistencia tecnica": entry("R$ 99,99 (diagnóstico até 30 min)", "retorno do laudo em até 24h"),
  "ar condicionado": entry("R$ 600,00 para instalação; R$ 350,00 para manutenção/limpeza", "agenda e valor final confirmados após avaliar BTUs e acesso"),
  pmoc: entry("R$ 179,99 por equipamento (contrato B2B)", "escopo contratual sob avaliação"),
  informatica: entry("R$ 99,99 (diagnóstico até 30 min)", "laudo de bancada em até 24h"),
  "interfone e cftv": entry("R$ 149,99 por ponto", "agendamento em até 24h"),
  "redes e wi-fi": entry("R$ 129,99", "agendamento em até 24h"),
  "marido de aluguel": entry("R$ 99,99 por até 30 min", "agendamento em até 24h"),
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

/** Palavras-chave → chave do mapa, para casar nomes livres de serviço. */
const MATCHERS: Array<[RegExp, string]> = [
  [/pintur|pintor|grafiato|textura|massa corrida/, "pintura"],
  [/eletric|eletrica|tomada|disjuntor|chuveiro eletrico|quadro/, "eletrica"],
  [/hidraul|encanador|vazamento|desentup|caixa d/, "hidraulica"],
  [/montagem|montador|movei/, "montagem de moveis"],
  [/pmoc/, "pmoc"],
  [/ar.?condicionado|split|climatiz/, "ar condicionado"],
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
  const airConditioning = /ar.?condicionado|split|climatiz/i.test(normalize(service || ""));
  const airDetails = airConditioning
    ? " Informarei os BTUs, a posição da unidade externa e se o acesso exige escada ou andaime; nesses casos o valor inicial do serviço dobra. Não buscamos cobrir o menor orçamento."
    : "";
  return `Entendi que o valor inicial é ${copy.from}${local}, com ${copy.window}. Sei que o valor final varia conforme complexidade, deslocamento e materiais.${airDetails}`;
}
