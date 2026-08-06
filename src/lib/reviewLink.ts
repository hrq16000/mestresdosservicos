/**
 * Link rastreável de avaliação pós-atendimento.
 * Usado no WhatsApp (mensagem pronta) e no QR code impresso.
 */
const slug = (v?: string) =>
  (v ?? "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export interface ReviewLinkInput {
  protocol?: string;
  servico?: string;
  cidade?: string;
  bairro?: string;
  nome?: string;
  /** origem do disparo: whatsapp, os_confirmacao, qr_impresso... */
  source?: string;
}

export const REVIEW_PATH = "/avaliar";

export function buildReviewUrl(input: ReviewLinkInput = {}): string {
  const base =
    typeof window !== "undefined" ? window.location.origin : "https://www.mestredosservicos.com.br";
  const p = new URLSearchParams();
  if (input.protocol) p.set("os", input.protocol);
  if (input.servico) p.set("servico", input.servico);
  if (input.cidade) p.set("cidade", input.cidade);
  if (input.bairro) p.set("bairro", input.bairro);
  if (input.nome) p.set("nome", input.nome);
  p.set("utm_source", "whatsapp");
  p.set("utm_medium", input.source || "pos_atendimento");
  p.set("utm_campaign", "avaliacao-estrelas");
  p.set("utm_term", slug(input.servico) || "geral");
  p.set("utm_content", [slug(input.cidade) || "sem-cidade", slug(input.bairro) || "sem-bairro"].join("__"));
  return `${base}${REVIEW_PATH}?${p.toString()}`;
}

/** Mensagem pronta de WhatsApp pedindo a avaliação em estrelas. */
export function buildReviewWhatsAppText(input: ReviewLinkInput = {}): string {
  const linhas = [
    "Olá! Aqui é a *Mestre dos Serviços*. 🙌",
    input.protocol ? `Atendimento *${input.protocol}* concluído.` : "Seu atendimento foi concluído.",
    "",
    "Sua opinião ajuda muito. Leva menos de 1 minuto:",
    buildReviewUrl(input),
    "",
    "Você escolhe as estrelas e marca se autoriza (ou não) a publicação do depoimento no site.",
  ];
  return linhas.join("\n");
}

/**
 * Variação de abertura por serviço/sintoma — aumenta a taxa de resposta
 * porque a mensagem cita exatamente o que foi feito.
 */
function openingFor(servico?: string): string {
  const t = (servico || "").toLowerCase();
  if (/(tv|tela|display|painel)/.test(t)) return "Como ficou a imagem da sua TV depois do reparo?";
  if (/(wi-?fi|rede|internet|roteador)/.test(t)) return "O sinal de Wi-Fi ficou estável nos cômodos?";
  if (/(pc|computad|notebook|macbook|montagem de pc|gamer|placa|gpu)/.test(t))
    return "O computador está rodando redondo depois do serviço?";
  if (/(el[eé]tric|tomada|disjuntor|chuveiro)/.test(t)) return "A parte elétrica ficou funcionando certinho?";
  if (/(hidr[aá]ulic|vazament|encanad|torneira)/.test(t)) return "O vazamento ficou 100% resolvido?";
  if (/(m[oó]vel|montagem)/.test(t)) return "A montagem ficou do jeito que você esperava?";
  if (/(geladeir|fog[aã]o|lava-?roupa|micro-?ondas|ar-?condicionado|climatiz)/.test(t))
    return "O equipamento voltou a funcionar como deveria?";
  if (/(cftv|c[âa]mera)/.test(t)) return "As câmeras estão gravando e acessíveis pelo celular?";
  if (/(pintur)/.test(t)) return "O acabamento da pintura ficou como você imaginava?";
  return "O serviço resolveu o que você precisava?";
}

/** Pedido de avaliação personalizado pelo serviço/sintoma atendido. */
export function buildReviewRequestVariant(input: ReviewLinkInput = {}): string {
  const nome = input.nome ? ` ${input.nome.split(" ")[0]}` : "";
  return [
    `Olá${nome}! Aqui é a *Mestre dos Serviços*. 🙌`,
    openingFor(input.servico),
    input.protocol ? `OS *${input.protocol}*${input.servico ? ` — ${input.servico}` : ""}.` : "",
    "",
    "Deixe sua nota em estrelas (menos de 1 minuto):",
    buildReviewUrl({ ...input, source: input.source || "pos_atendimento" }),
    "",
    "Na página você marca se autoriza publicar o depoimento no site. ⭐",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Lembrete (reenvio) quando o cliente não avaliou dentro do prazo. */
export function buildReviewReminderText(input: ReviewLinkInput = {}): string {
  const nome = input.nome ? ` ${input.nome.split(" ")[0]}` : "";
  return [
    `Oi${nome}, tudo certo? 😊`,
    input.protocol ? `Só passando para lembrar da avaliação da OS *${input.protocol}*.` : "Só passando para lembrar da sua avaliação.",
    "É rapidinho e nos ajuda muito:",
    buildReviewUrl({ ...input, source: "lembrete" }),
    "",
    "Se preferir não avaliar, é só ignorar esta mensagem — sem problema algum. 👍",
  ].join("\n");
}

/** Aviso ao cliente quando a avaliação é aprovada e publicada. */
export function buildReviewPublishedText(input: ReviewLinkInput = {}): string {
  const nome = input.nome ? ` ${input.nome.split(" ")[0]}` : "";
  const base =
    typeof window !== "undefined" ? window.location.origin : "https://www.mestredosservicos.com.br";
  return [
    `Olá${nome}! Sua avaliação foi publicada no nosso site. 💚`,
    input.protocol ? `Referente à OS *${input.protocol}*.` : "",
    "Muito obrigado pela confiança!",
    `${base}/#avaliacoes`,
  ]
    .filter(Boolean)
    .join("\n");
}
