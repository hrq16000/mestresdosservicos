import { Helmet } from "@/lib/helmet-compat";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";
import { LucideIcon, CheckCircle2 } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import { ReactNode } from "react";
import LocalServiceGallery from "./LocalServiceGallery";

interface EquipmentPageTemplateProps {
  equipment: string;
  equipmentSlug: string;
  city?: string;
  citySlug?: string;
  icon: LucideIcon;
  description: string;
  problems: string[];
  brands: string[];
  neighborhoods?: string[];
  /** Categoria curta para tracking (TV, Geladeira, Máquina de Lavar…). */
  equipmentType?: string;
  /** Conteúdo extra renderizado antes do CTA final (ex.: TVDefectsDetail). */
  extraContent?: ReactNode;
}

const EquipmentPageTemplate = ({
  equipment,
  city,
  icon: Icon,
  description,
  problems,
  brands,
  neighborhoods,
  equipmentType,
  extraContent,
}: EquipmentPageTemplateProps) => {
  const faqCity = city || "Curitiba e Região";
  const faqs = getLocalFaqs({ city: faqCity, service: equipment });

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(buildLocalFaqSchema(faqs))}</script>
      </Helmet>
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary/20 rounded-2xl mb-6">
                <Icon className="h-10 w-10 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                {equipment}
                {city && <span className="text-secondary"> {city}</span>}
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
                {description}
              </p>
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService={equipment}
                  defaultCity={city}
                  equipmentType={equipmentType ?? equipment}
                  placement="hero"
                  variant="hero"
                  size="xl"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problemas que resolvemos */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Problemas que Resolvemos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {problems.map((problem, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                  >
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground">{problem}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Marcas atendidas */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Marcas Atendidas
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {brands.map((brand, index) => (
                  <span
                    key={index}
                    className="bg-background border border-border/50 rounded-full px-4 py-2 text-foreground text-sm font-medium"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA padrão de meio de página */}
        <MidPriceCTA service={equipment} city={city} />

        {extraContent}

        {/* Bairros atendidos */}
        {neighborhoods && neighborhoods.length > 0 && (
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                  Bairros Atendidos{city ? ` em ${city}` : ""}
                </h2>
                <div className="flex flex-wrap justify-center gap-2">
                  {neighborhoods.slice(0, 20).map((neighborhood, index) => (
                    <span
                      key={index}
                      className="bg-muted/50 border border-border/50 rounded-lg px-3 py-1.5 text-muted-foreground text-sm"
                    >
                      {neighborhood}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA Final */}
        <section className="py-16 bg-hero">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
              Precisa de {equipment}?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Entre em contato agora e receba um orçamento sem compromisso.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultService={equipment}
                defaultCity={city}
                equipmentType={equipmentType ?? equipment}
                placement="final"
                variant="hero"
                size="xl"
                noticeClassName="text-primary-foreground/70"
              />
            </div>
          </div>
        </section>
        <LocalServiceGallery city={city || "Curitiba e Região"} count={6} />
        <section id="faq" className="py-16 bg-background scroll-mt-20" aria-labelledby="faq-heading">
          <div className="container max-w-3xl">
            <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Perguntas frequentes — {equipment} em {faqCity}
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-border/60 bg-card p-4">
                  <summary className="cursor-pointer font-semibold text-foreground flex justify-between items-center">
                    {f.q}
                    <span className="text-primary transition-transform group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default EquipmentPageTemplate;
