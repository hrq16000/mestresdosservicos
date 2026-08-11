/**
 * WhatsApp B2B — links diretos com mensagem pré-preenchida por segmento.
 *
 * Estratégia operacional:
 * - Hoje usamos o mesmo número do varejo ((41) 9 9745-2053).
 * - O segmento é codificado no início da mensagem ("[B2B • Condomínio]")
 *   para que o atendente direcione o lead ao funil B2B e o tracking
 *   diferencie claramente leads B2B de leads do varejo.
 * - Quando um número exclusivo B2B for contratado, defina
 *   `VITE_WHATSAPP_B2B` no ambiente (ex: "5541999998888"). O código
 *   passará a usar esse número automaticamente, sem mudanças no app.
 */

export type B2BSegment =
  | "condominio"
  | "imobiliaria"
  | "alto_padrao"
  | "empresa"
  | "garantia"
  | "lead_magnet_pmoc";

const DEFAULT_NUMBER = "5541997452053";
const B2B_NUMBER =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_WHATSAPP_B2B) ||
  DEFAULT_NUMBER;

const SEG_LABEL: Record<B2BSegment, string> = {
  condominio: "Condomínio",
  imobiliaria: "Imobiliária",
  alto_padrao: "Alto padrão",
  empresa: "Empresa / Clínica",
  garantia: "Garantia estendida",
  lead_magnet_pmoc: "Checklist PMOC",
};

const SEG_INTRO: Record<B2BSegment, string> = {
  condominio:
    "Sou síndico(a) ou administradora e quero uma proposta de manutenção predial (PMOC, elétrica, hidráulica, plantão 24h, SLA mensal).",
  imobiliaria:
    "Sou de imobiliária e preciso de vistoria, laudo fotográfico e reparos pré-locação com NFS-e.",
  alto_padrao:
    "Preciso de atendimento de alto padrão (sigilo, profissionais selecionados, garantia estendida).",
  empresa:
    "Tenho uma empresa / clínica e quero contrato de manutenção preventiva e corretiva.",
  garantia:
    "Tenho dúvidas sobre garantia estendida (15 ou 30 anos) e contrato de manutenção preventiva.",
  lead_magnet_pmoc:
    "Quero o checklist de PMOC + orçamento rápido para meu condomínio.",
};

export interface BuildB2BLinkOpts {
  segment: B2BSegment;
  /** Cidade ou bairro do imóvel/cliente, opcional. */
  city?: string;
  /** Nome da organização (condomínio/imobiliária/empresa), opcional. */
  organization?: string;
  /** Mensagem extra, opcional (ex: detalhes do escopo). */
  extra?: string;
}

export const buildB2BWhatsAppLink = ({
  segment,
  city,
  organization,
  extra,
}: BuildB2BLinkOpts): string => {
  const lines = [
    `[B2B • ${SEG_LABEL[segment]}] Olá, vim do site Mestre dos Serviços.`,
    SEG_INTRO[segment],
  ];
  if (organization) lines.push(`Organização: ${organization}`);
  if (city) lines.push(`Cidade/bairro: ${city}`);
  if (extra) lines.push(extra);
  lines.push(
    "Aceito os Termos e a Política de Privacidade (LGPD) e autorizo o contato.",
  );
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${B2B_NUMBER}?text=${text}`;
};

export const B2B_WHATSAPP_NUMBER = B2B_NUMBER;