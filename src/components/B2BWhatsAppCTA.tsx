import { MessageCircle } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackWhatsApp } from "@/lib/track";
import { trackB2B } from "@/lib/trackB2B";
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
  /** Classes extras aplicadas ao botão (ex.: contraste sobre fundos escuros). */
  buttonClassName?: string;
  /** Identificador de superfície para tracking. */
  surface?: string;
  /**
   * Por padrão (false), o CTA encaminha o usuário ao funil estruturado
   * "/facilities/abrir-chamado" (estilo ServiceNow). Defina como `true`
   * APENAS em telas onde o lead já preencheu o funil (ex: tela de sucesso),
   * para abrir o WhatsApp direto com a mensagem pré-preenchida.
   */
  directWhatsApp?: boolean;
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
  buttonClassName,
  surface = "b2b_cta",
  directWhatsApp = false,
}: Props) => {
  const resolvedLabel =
    label ?? (directWhatsApp ? "Falar agora no WhatsApp B2B" : "Abrir chamado B2B (com escopo)");

  const funnelHref = (() => {
    const params = new URLSearchParams({ segment });
    if (city) params.set("city", city);
    if (organization) params.set("org", organization);
    params.set("scroll", "1");
    return `/facilities/abrir-chamado?${params.toString()}`;
  })();

  const waHref = buildB2BWhatsAppLink({ segment, city, organization, extra });

  return (
    <div className={cn("flex w-full max-w-full flex-col items-center gap-1.5", className)}>
      <Button
        asChild
        variant={variant}
        size={size}
        className={cn("gap-2 cta-shine cta-glow max-w-full h-auto min-h-11 whitespace-normal text-center leading-snug py-3", buttonClassName)}
        data-testid="b2b-whatsapp-cta"
      >
        {directWhatsApp ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackWhatsApp({
                surface: `${surface}_direct`,
                label: resolvedLabel,
                service: `B2B:${segment}`,
                city,
              });
              trackB2B({
                event: "b2b_whatsapp_click",
                segment,
                metadata: { surface: `${surface}_direct`, city, organization },
              });
            }}
          >
            <MessageCircle className="h-5 w-5" />
            {resolvedLabel}
          </a>
        ) : (
          <Link
            to={funnelHref}
            onClick={() => {
              trackWhatsApp({
                surface: `${surface}_funnel`,
                label: resolvedLabel,
                service: `B2B:${segment}`,
                city,
              });
              trackB2B({
                event: "b2b_intake_open",
                segment,
                metadata: { surface: `${surface}_funnel`, city, organization },
              });
            }}
          >
            <MessageCircle className="h-5 w-5" />
            {resolvedLabel}
          </Link>
        )}
      </Button>
      <p
        className={cn(
          "text-[11px] leading-tight opacity-80 text-center max-w-xs",
          noticeClassName,
        )}
      >
        {directWhatsApp
          ? "Atendimento B2B dedicado · respostas em minutos em horário comercial."
          : "Funil rápido com escopo e protocolo · seguimos no WhatsApp B2B."}
      </p>
    </div>
  );
};

export default B2BWhatsAppCTA;