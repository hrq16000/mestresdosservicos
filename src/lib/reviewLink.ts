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
