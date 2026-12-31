import { Camera, Video } from "lucide-react";

/**
 * Aviso universal e obrigatório exibido em TODOS os fluxos de contato,
 * agendamento e quiz: explicita ao cliente que o envio de fotos e vídeos
 * pelo WhatsApp é exigido para iniciar o atendimento. Garante consistência
 * de copy + acessibilidade (role="note", label descritivo, contraste AA).
 */
interface Props {
  /** Etapa visível ao cliente (usado para variar a microcopy). */
  step?: "contato" | "quiz" | "agendamento" | "orcamento";
  className?: string;
  /** Resumo com explicação disponível, para telas pequenas do funil. */
  compact?: boolean;
}

const STEP_LABEL: Record<NonNullable<Props["step"]>, string> = {
  contato: "antes de iniciarmos o atendimento",
  quiz: "para avaliar o serviço, confirmar o valor e o atendimento",
  agendamento: "para confirmar o agendamento da visita técnica",
  orcamento: "para validar a estimativa e as condições do serviço",
};

export const MEDIA_REQUIRED_HEADLINE =
  "Envio obrigatório de fotos e vídeos pelo WhatsApp";

const MediaRequiredNotice = ({ step = "contato", className = "", compact = false }: Props) => {
  const label = STEP_LABEL[step];
  const explanation = <p className="mt-0.5">
    Para todos os serviços (residencial, B2B, Facilities, eletrônicos e premium), o envio de <strong>fotos e/ou vídeos curtos</strong> pelo WhatsApp é <strong>obrigatório</strong> {label}. Sem as imagens não conseguimos validar o escopo, garantir o preço, nem despachar o técnico.
  </p>;
  return (
    <aside
      role="note"
      aria-label={MEDIA_REQUIRED_HEADLINE}
      data-testid="media-required-notice"
      className={`flex gap-3 rounded-xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-100 ${className}`}
    >
      <div className="flex shrink-0 items-center gap-1 pt-0.5" aria-hidden="true">
        <Camera className="h-4 w-4" />
        <Video className="h-4 w-4" />
      </div>
      <div className="text-xs md:text-sm leading-snug">
        <p className="font-semibold">📸🎥 {MEDIA_REQUIRED_HEADLINE}</p>
        {compact ? <details className="mt-1"><summary className="cursor-pointer">Por que enviar?</summary>{explanation}</details> : explanation}
      </div>
    </aside>
  );
};

export default MediaRequiredNotice;