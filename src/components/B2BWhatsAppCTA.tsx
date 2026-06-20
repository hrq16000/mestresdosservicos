import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackWhatsApp } from "@/lib/track";
import { buildB2BWhatsAppLink, type B2BSegment } from "@/lib/whatsappB2B";

interface Props {
  segment: B2BSegment;
  label?: string;
  city?: string;
  organization?: string;
  extra?: string;
  className?: string;
  size?: React.ComponentProps<typeof Button>["size"];
  variant?: React.ComponentProps<typeof Button>["variant"];
  noticeClassName?: string;
  /** Identificador de superfície para tracking. */
  surface?: string;
}

/**
 * CTA WhatsApp dedicado B2B — abre direto o WhatsApp com mensagem
 * pré-preenchida específica do segmento (sem passar pelo quiz de varejo).
 * Usado em /facilities, /facilities/condominios, /garantias,
 * /facilities/cases e nas páginas de garantia estendida (15/30 anos).
 */
const B2BWhatsAppCTA = ({
  segment,
  label,
  city,
  organization,
  extra,
  className,
  size = "lg",
  variant = "whatsapp",
  noticeClassName,
  surface = "b2b_cta",
}: Props) => {
  const href = buildB2BWhatsAppLink({ segment, city, organization, extra });
  const resolvedLabel = label ?? "Falar com especialista B2B no WhatsApp";

  return (
    <div className={cn("flex flex-col items-center gap-1.5", className)}>
      <Button
        asChild
        variant={variant}
        size={size}
        className="gap-2 cta-shine cta-glow"
        data-testid="b2b-whatsapp-cta"
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackWhatsApp({
              surface,
              label: resolvedLabel,
              service: `B2B:${segment}`,
              city,
            })
          }
        >
          <MessageCircle className="h-5 w-5" />
          {resolvedLabel}
        </a>
      </Button>
      <p
        className={cn(
          "text-[11px] leading-tight opacity-80 text-center max-w-xs",
          noticeClassName,
        )}
      >
        Atendimento B2B dedicado · respostas em minutos em horário comercial.
      </p>
    </div>
  );
};

export default B2BWhatsAppCTA;