import { LucideIcon, MessageCircle, Phone, Check, Clock, Shield, Award, Users } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

interface ServiceFeature {
  title: string;
  description: string;
}

interface AboutServiceTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  features: ServiceFeature[];
  benefits: string[];
  process: string[];
  brands?: string[];
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  serviceName: string;
}

const AboutServiceTemplate = ({
  title,
  subtitle,
  description,
  longDescription,
  icon: Icon,
  features,
  benefits,
  process,
  brands,
  metaTitle,
  metaDescription,
  canonicalUrl,
  serviceName,
}: AboutServiceTemplateProps) => {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": longDescription,
    "url": canonicalUrl,
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://mestredosservicos.com.br/#organization",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Curitiba",
        "addressRegion": "PR",
        "addressCountry": "BR",
      },
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
      { "@type": "City", "name": "Araucária" },
      { "@type": "City", "name": "Campo Largo" },
    ],
    "offers": {
      "@type": "Offer",
      "price": "99.99",
      "priceCurrency": "BRL",
      "description": "A partir de R$ 99,99 por até 30 minutos",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://mestredosservicos.com.br",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Serviços",
        "item": "https://mestredosservicos.com.br/servicos",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `Sobre ${serviceName}`,
        "item": canonicalUrl,
      },
    ],
  };

  const highlights = [
    { icon: Clock, title: "Atendimento Rápido", description: "Resposta em até 24h" },
    { icon: Shield, title: "Garantia no Serviço", description: "Trabalho com qualidade" },
    { icon: Award, title: "Técnicos Qualificados", description: "Profissionais experientes" },
    { icon: Users, title: "Milhares de Clientes", description: "Satisfação garantida" },
  ];

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                  <Icon className="h-10 w-10 text-secondary" />
                </div>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  {title}
                </h1>
                <p className="text-xl text-secondary font-semibold mb-4">{subtitle}</p>
                <p className="text-primary-foreground/80 text-lg mb-8">{description}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://wa.me/5541997452053?text=Olá! Gostaria de saber mais sobre os serviços."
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

          {/* Highlights */}
          <section className="py-12 bg-muted/50">
            <div className="container">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {highlights.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-secondary/20 rounded-xl flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Sobre o Serviço
                </h2>
                <div className="prose prose-lg max-w-none text-muted-foreground">
                  <p className="text-lg leading-relaxed">{longDescription}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  O Que Oferecemos
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-card rounded-xl p-6 border border-border/50 shadow-sm"
                    >
                      <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Como Funciona
                </h2>
                <div className="space-y-4">
                  {process.map((step, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 bg-muted/50 rounded-xl p-5 border border-border/50"
                    >
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-foreground font-bold">{index + 1}</span>
                      </div>
                      <p className="text-foreground pt-2">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Por Que Nos Escolher
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50"
                    >
                      <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Brands */}
          {brands && brands.length > 0 && (
            <section className="py-16 bg-background">
              <div className="container">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                    Marcas que Atendemos
                  </h2>
                  <div className="flex flex-wrap justify-center gap-4">
                    {brands.map((brand, index) => (
                      <span
                        key={index}
                        className="bg-muted/50 px-4 py-2 rounded-full text-foreground font-medium border border-border/50"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Precisa deste serviço?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)
              </p>
              <a
                href="https://wa.me/5541997452053?text=Olá! Preciso de um orçamento."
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
    </>
  );
};

export default AboutServiceTemplate;
