import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import { Check, Clock } from "lucide-react";
import WhatsAppCTAButton from "./WhatsAppCTAButton";

interface MidPriceCTAProps {
  /** Optional service / location context forwarded to the WhatsApp quiz */
  service?: string;
  city?: string;
  neighborhood?: string;
  /** Override section heading. Defaults to "Serviços a partir de" */
  heading?: string;
  /** Optional eyebrow chip. Defaults to "Atendimento Rápido" */
  eyebrow?: string;
}

/**
 * Reusable mid-page CTA card that standardizes the
 * "R$ 99,99 + 20 minutos + WhatsApp" pattern across every template.
 * Visually mirrors PriceSection (the home anchor block) so users see the
 * exact same offer on every page.
 *
 * IMPORTANT: there must be exactly one WhatsAppCTAButton inside this block.
 */
const MidPriceCTA = ({
  service,
  city,
  neighborhood,
  heading = "Serviços a partir de",
  eyebrow = "Atendimento Rápido",
}: MidPriceCTAProps) => {
  const installationActive = /marido[- ]de[- ]aluguel/i.test(service ?? "");
  const benefits = [
    installationActive ? "Orçamento antes de contratar" : "Diagnóstico inicial incluso",
    "Profissional qualificado",
    "Ferramentas inclusas",
    "Garantia no serviço",
    "Atendimento imediato",
    "Sem taxa de deslocamento*",
  ];

  return (
    <section
      data-cta="mid-price"
      aria-label={installationActive ? "Calcular orçamento de fixações" : "Agendar serviço a partir de R$ 99,99 pelo WhatsApp"}
      className="py-10 md:py-16 bg-primary relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full text-sm font-semibold text-secondary mb-6">
            <Clock className="h-4 w-4" />
            {eyebrow}
          </span>

          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            {heading}
          </h2>

          {installationActive ? <div className="mb-6 text-2xl md:text-4xl font-semibold text-primary-foreground">{INSTALLATION_PRICE_COPY}</div> : <div className="mb-6">
            <span className="font-display text-6xl md:text-8xl font-bold text-secondary">
              R$ 99<span className="text-3xl md:text-4xl">,99</span>
            </span>
            <p className="text-primary-foreground/80 text-lg mt-2">
              até 20 minutos de serviço
            </p>
          </div>}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8 max-w-2xl mx-auto">
            {benefits.map((b) => (
              <div
                key={b}
                className="flex items-center gap-2 bg-primary-foreground/10 rounded-lg px-3 py-2"
              >
                <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-sm text-primary-foreground text-left">{b}</span>
              </div>
            ))}
          </div>

          <WhatsAppCTAButton
            placement="mid"
            label="Agendar Serviço Agora"
            variant="hero"
            size="xl"
            defaultService={service}
            defaultCity={city}
            defaultNeighborhood={neighborhood}
            noticeClassName="text-primary-foreground/70"
          />

          <p className="text-primary-foreground/50 text-xs mt-6">
            *Taxa de deslocamento pode variar conforme a região. Consulte condições.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MidPriceCTA;
