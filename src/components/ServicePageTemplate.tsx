import { LucideIcon, Check, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";

interface ServiceSchemaData {
  serviceName: string;
  serviceDescription: string;
  serviceUrl: string;
  serviceType?: string;
}

interface RelatedLink {
  label: string;
  href: string;
}

interface ServicePageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  services: string[];
  benefits?: string[];
  metaTitle?: string;
  metaDescription?: string;
  schemaData?: ServiceSchemaData;
  relatedLinks?: RelatedLink[];
  /** Slot rendered between the Services list and the Benefits sections.
   *  Use it for banners that should sit visually in the middle of the page. */
  midSlot?: ReactNode;
  /** Slot rendered after the Benefits and before the Related Links section. */
  extraSections?: ReactNode;
}

const ServicePageTemplate = ({
  title,
  subtitle,
  description,
  icon: Icon,
  services,
  benefits,
  metaTitle,
  metaDescription,
  schemaData,
  relatedLinks,
  midSlot,
  extraSections,
}: ServicePageTemplateProps) => {
  const defaultBenefits = [
    "Profissionais qualificados",
    "Garantia no serviço",
    "Atendimento rápido",
    "Preço justo",
    "Equipamentos profissionais",
    "Orçamento sem compromisso",
  ];

  const serviceSchema = schemaData ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": schemaData.serviceName,
    "description": schemaData.serviceDescription,
    "url": schemaData.serviceUrl,
    "serviceType": schemaData.serviceType || schemaData.serviceName,
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://mestredosservicos.com.br/#organization",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Curitiba",
        "addressRegion": "PR",
        "addressCountry": "BR"
      }
    },
    "areaServed": [
      { "@type": "City", "name": "Curitiba" },
      { "@type": "City", "name": "São José dos Pinhais" },
      { "@type": "City", "name": "Pinhais" },
      { "@type": "City", "name": "Colombo" },
      { "@type": "City", "name": "Araucária" },
      { "@type": "City", "name": "Campo Largo" }
    ],
    "offers": {
      "@type": "Offer",
      "priceCurrency": "BRL",
      "availability": "https://schema.org/InStock",
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": "99.99",
        "priceCurrency": "BRL",
        "description": "A partir de R$ 99,99 por até 30 minutos"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Serviços de ${schemaData.serviceName}`,
      "itemListElement": services.map((service, index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service
        },
        "position": index + 1
      }))
    }
  } : null;

  const breadcrumbSchema = schemaData ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://mestredosservicos.com.br"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Serviços",
        "item": "https://mestredosservicos.com.br/servicos"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": schemaData.serviceName,
        "item": schemaData.serviceUrl
      }
    ]
  } : null;

  return (
    <>
      {schemaData && (
        <Helmet>
          {metaTitle && <title>{metaTitle}</title>}
          {metaDescription && <meta name="description" content={metaDescription} />}
          <link rel="canonical" href={schemaData.serviceUrl} />
          <script type="application/ld+json">
            {JSON.stringify(serviceSchema)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(breadcrumbSchema)}
          </script>
        </Helmet>
      )}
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
                  <WhatsAppCTAButton
                    defaultService={title}
                    label="Solicitar Orçamento"
                    variant="hero"
                    size="lg"
                    noticeClassName="text-primary-foreground/70"
                  />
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

          {/* Services List */}
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Nossos Serviços
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-muted/50 rounded-xl p-4 border border-border/50"
                    >
                      <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {midSlot && (
            <section className="bg-background">
              <div className="container max-w-5xl">{midSlot}</div>
            </section>
          )}

          {/* Benefits */}
          <section className="py-16 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                  Por Que Escolher Nosso Serviço?
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {(benefits || defaultBenefits).map((benefit, index) => (
                    <div
                      key={index}
                      className="bg-card rounded-xl p-4 shadow-card border border-border/50"
                    >
                      <Check className="h-6 w-6 text-secondary mx-auto mb-2" />
                      <span className="text-sm font-medium text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {extraSections}

          {/* Related Links */}
          {relatedLinks && relatedLinks.length > 0 && (
            <section className="py-16 bg-background">
              <div className="container">
                <div className="max-w-4xl mx-auto">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                    Saiba Mais
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {relatedLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:bg-muted transition-colors text-center"
                      >
                        <span className="text-foreground font-medium">{link.label}</span>
                      </a>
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
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService={title}
                  label="Chamar no WhatsApp"
                  variant="default"
                  size="xl"
                  noticeClassName="text-secondary-foreground/80"
                />
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ServicePageTemplate;
