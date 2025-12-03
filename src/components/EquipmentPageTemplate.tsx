import { Helmet } from "react-helmet-async";
import { LucideIcon, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { Button } from "./ui/button";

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
}

const EquipmentPageTemplate = ({
  equipment,
  equipmentSlug,
  city,
  citySlug,
  icon: Icon,
  description,
  problems,
  brands,
  neighborhoods,
}: EquipmentPageTemplateProps) => {
  const locationText = city ? ` em ${city}` : " em Curitiba e Região";
  const whatsappMessage = `Olá! Preciso de ${equipment.toLowerCase()}${locationText}.`;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/5541997452053?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="hero" size="lg" className="w-full sm:w-auto gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Chamar no WhatsApp
                  </Button>
                </a>
                <a href="tel:+5541997452053">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Phone className="h-5 w-5" />
                    (41) 9745-2053
                  </Button>
                </a>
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
              Entre em contato agora e receba um orçamento sem compromisso. Atendimento rápido e profissional.
            </p>
            <a
              href={`https://wa.me/5541997452053?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="hero" size="lg" className="gap-2">
                <MessageCircle className="h-5 w-5" />
                Solicitar Orçamento Grátis
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default EquipmentPageTemplate;
