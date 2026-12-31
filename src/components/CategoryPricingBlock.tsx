import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import { Check, MessageCircle, Clock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackClick } from "@/lib/track";

/**
 * Bloco padronizado de pricing + conscientização de custos para landings de categoria.
 * - Faixa "a partir de R$ 99,99 / até 20 min"
 * - Comparativo: orçamento WhatsApp grátis × visita técnica R$ 99,99 (abatida 100%)
 * - CTA "Agendar via WhatsApp" → abre o quiz global via evento `mds-open-quiz`
 */
interface CategoryPricingBlockProps {
  category: string;
}

const CategoryPricingBlock = ({ category }: CategoryPricingBlockProps) => {
  const installationActive = /marido[- ]de[- ]aluguel/i.test(category);
  const openQuiz = () => {
    if (typeof window === "undefined") return;
    trackClick({
      event: "agendar_whatsapp_click",
      category: "conversion",
      label: category,
      placement: "category_pricing_block",
      surface: "landing_category",
      service: category,
    });
    window.dispatchEvent(new CustomEvent("mds-open-quiz"));
  };

  return (
    <section
      className="py-10 md:py-14 bg-muted/40 border-y border-border"
      aria-labelledby="pricing-block-title"
    >
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <h2
              id="pricing-block-title"
              className="font-display text-2xl md:text-3xl font-bold mb-2"
            >
              {category}: {installationActive ? INSTALLATION_PRICE_COPY : "a partir de R$ 99,99 · até 20 min"}
            </h2>
            <p className="text-foreground/70 text-base md:text-lg">
              Atendimento rápido em Curitiba e Região Metropolitana — orçamento sem compromisso pelo WhatsApp.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-8">
            <article className="rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <MessageCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">Orçamento pelo WhatsApp</h3>
              </div>
              <p className="text-3xl font-bold text-primary mb-2">100% grátis</p>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />Resposta rápida, sem compromisso</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />Envie fotos, vídeos e o defeito</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />Estimativa antes da visita</li>
              </ul>
            </article>

            <article className="rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Wallet className="w-5 h-5 text-primary" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">Visita técnica presencial</h3>
              </div>
              <p className="text-3xl font-bold mb-2">
                R$ 99,99
                <span className="text-sm font-medium text-foreground/60"> · até 20 min</span>
              </p>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />Diagnóstico técnico no local</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />Orçamento detalhado por escrito</li>
                <li className="flex gap-2"><Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /><strong>Abatido 100%</strong> do valor final se aprovar o serviço</li>
              </ul>
            </article>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              onClick={openQuiz}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Agendar via WhatsApp
            </Button>
            <p className="flex items-center gap-1 text-xs md:text-sm text-foreground/60">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Atendimento normalmente em até 24h
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryPricingBlock;