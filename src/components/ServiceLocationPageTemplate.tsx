import { LucideIcon, MessageCircle, Check, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import LocalBusinessSchema from "./LocalBusinessSchema";

interface ServiceLocationPageTemplateProps {
  service: string;
  serviceSlug: string;
  city: string;
  citySlug: string;
  icon: LucideIcon;
  description: string;
  services: string[];
  neighborhoods: string[];
}

const ServiceLocationPageTemplate = ({
  service,
  serviceSlug,
  city,
  citySlug,
  icon: Icon,
  description,
  services,
  neighborhoods,
}: ServiceLocationPageTemplateProps) => {
  const whatsappMessage = encodeURIComponent(`Olá! Preciso de ${service} em ${city}.`);

  return (
    <div className="min-h-screen flex flex-col">
      <LocalBusinessSchema
        name={`${service} em ${city} | Mestre dos Serviços`}
        description={description}
        city={city}
        url={`https://mestredosservicos.com.br/${serviceSlug}-${citySlug}`}
        service={service}
      />
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Icon className="h-8 w-8 text-secondary" />
                </div>
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-secondary" />
                </div>
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                {service} em {city}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-4">
                Mestre dos Serviços
              </p>
              <p className="text-primary-foreground/80 text-lg mb-8">
                {description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`https://wa.me/5541997452053?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="hero" size="lg" className="w-full sm:w-auto gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Solicitar Orçamento
                  </Button>
                </a>
                <a href="tel:+5541997452053">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    <Phone className="h-5 w-5" />
                    (41) 99745-2053
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Breadcrumb SEO */}
        <nav className="bg-muted/30 py-3 border-b border-border/50">
          <div className="container">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground" itemScope itemType="https://schema.org/BreadcrumbList">
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to="/" itemProp="item" className="hover:text-primary">
                  <span itemProp="name">Início</span>
                </Link>
                <meta itemProp="position" content="1" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to={`/${serviceSlug}`} itemProp="item" className="hover:text-primary">
                  <span itemProp="name">{service}</span>
                </Link>
                <meta itemProp="position" content="2" />
              </li>
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <Link to={`/${citySlug}`} itemProp="item" className="hover:text-primary">
                  <span itemProp="name">{city}</span>
                </Link>
                <meta itemProp="position" content="3" />
              </li>
            </ol>
          </div>
        </nav>

        {/* Services List */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Serviços de {service} em {city}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                  >
                    <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhoods */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
              Bairros Atendidos em {city}
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Atendemos {service.toLowerCase()} em todos os bairros de {city}
            </p>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {neighborhoods.map((neighborhood, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-card rounded-lg px-4 py-2 border border-border/50"
                >
                  <Check className="h-4 w-4 text-secondary" />
                  <span className="text-sm text-foreground">{neighborhood}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Precisa de {service} em {city}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
            </p>
            <a
              href={`https://wa.me/5541997452053?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="default" size="xl" className="gap-2">
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp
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

export default ServiceLocationPageTemplate;
