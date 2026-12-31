import { inferPrazo, type TriagemMedia } from "@/lib/triagemDraft";

export const WHATSAPP_NUMBER = "5541997452053";
export const TERMS_VERSION = "triage-v1";

export interface TriagemMessageInput {
  nome: string;
  telefone: string;
  equipamento: string;
  defeito: string;
  media: TriagemMedia[];
}

export interface TriagemMessageBuilt {
  text: string;
  url: string;
  prazo: string;
}

/** Monta a mensagem exata enviada ao WhatsApp na triagem premium. */
export const buildTriagemMessage = (input: TriagemMessageInput): TriagemMessageBuilt => {
  const prazo = inferPrazo(input.equipamento || "");
  const mediaBlock = input.media.length
    ? ["", "*Mídia anexada:*", ...input.media.map((m, i) => `${i + 1}. ${m.url}`)]
    : ["", "*Mídia:* enviarei o vídeo na sequência desta conversa."];

  const text = [
    "*Solicitação de Triagem Premium — Mestre dos Serviços*",
    "",
    "💬 *Orçamento via WhatsApp: 100% grátis*",
    "🛠️ *Visita técnica presencial: R$ 99,99 (até 30 min) — abatidos 100% se você aprovar o serviço.*",
    "",
    `*Cliente:* ${input.nome || "—"}`,
    `*Telefone:* ${input.telefone || "—"}`,
    `*Equipamento:* ${input.equipamento || "—"}`,
    `*Defeito relatado:* ${input.defeito || "—"}`,
    `*Prazo previsto:* ${prazo}`,
    ...mediaBlock,
    "",
    `*Termos aceitos (v${TERMS_VERSION}):*`,
    "✅ Taxa R$ 99,99 (bancada) ou R$ 99,99 (visita técnica em até 20 min)",
    "✅ Prazos: 1–3 dias úteis (celular) / 15–60 dias úteis (TV, som, placas)",
    "✅ Termos e Condições de Serviço e Garantia",
    "✅ Orçamento WhatsApp grátis · Visita R$ 99,99 (abatida 100% se fechar)",
    "",
    "*Política comercial:* Orçamento por WhatsApp é 100% gratuito. Visita técnica presencial = R$ 99,99 (até 30 min), abatidos integralmente do orçamento final caso o serviço seja aprovado.",
    "",
    "Aguardo orientação para coleta e início do diagnóstico.",
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  return { text, url, prazo };
};

/** SHA-256 hex via SubtleCrypto (browser/Deno). Fallback: string vazia. */
export const hashTriagemPayload = async (text: string): Promise<string> => {
  try {
    const enc = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return "";
  }
};