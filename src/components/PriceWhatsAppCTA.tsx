import { MessageCircle, Clock, BadgeDollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackWhatsApp } from "@/lib/track";

interface Props {
  /** Optional override of the WhatsApp prefilled text */
  message?: string;
  /** Surface label sent to analytics */
  surface?: string;
  service?: string;
  city?: string;
  neighborhood?: string;
  /** Visual variant */
  variant?: "section" | "inline";
  /** Optional headline above the CTA */
  heading?: string;
}

/**
 * Reusable CTA bloc displayed on the home and every service / city / bairro page.
 * Standardizes the "R$ 99,99 · até 20 minutos · WhatsApp" pattern so the offer
 * is presented identically across the entire site (CDC compliant).
 */
const PriceWhatsAppCTA = ({
  message,
  surface = "price_whatsapp_cta",
  service,
  city,
  neighborhood,
  variant = "section",
  heading,
}: Props) => {
  const text =
    message ??
    `Olá! Quero um orçamento de ${service ?? "serviço"}${
      neighborhood ? ` no ${neighborhood}` : city ? ` em ${city}` : ""
    }. Atende a partir de R$ 99,99 (até 20 min)?`;
  const href = `https://wa.me/5541997452053?text=${encodeURIComponent(text)}`;

  const inner = (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 rounded-2xl border border-secondary/40 bg-card p-6 text-center shadow-sm md:flex-row md:justify-between md:text-left">
      <div className="flex flex-col gap-1">
        {heading && <p className="text-sm font-semibold text-primary">{heading}</p>}
        <p className="font-display text-2xl font-bold text-foreground">
          A partir de <span className="text-primary">R$ 99,99</span>
        </p>
        <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground md:justify-start">
          <span className="inline-flex items-center gap-1">
            <BadgeDollarSign className="h-4 w-4" /> Preço fixo
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" /> até 20 minutos de serviço
          </span>
        </div>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-tracked="true"
        onClick={() =>
          trackWhatsApp({ surface, label: "price_whatsapp_cta", service, city, neighborhood })
        }
      >
        <Button variant="hero" size="lg" className="cta-shine gap-2">
          <MessageCircle className="h-5 w-5" />
          Agendar via WhatsApp
        </Button>
      </a>
    </div>
  );

  if (variant === "inline") return inner;

  return (
    <section
      data-cta="price-whatsapp"
      aria-label="Orçamento por WhatsApp a partir de R$ 99,99 em até 20 minutos"
      className="bg-muted/40 py-10"
    >
      <div className="container">{inner}</div>
    </section>
  );
};

export default PriceWhatsAppCTA;