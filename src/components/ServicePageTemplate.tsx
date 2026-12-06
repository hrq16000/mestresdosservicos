import { INSTALLATION_PRICE_COPY } from "@/lib/installationQuote";
import PriceDisclaimer from "@/components/PriceDisclaimer";
import { startingAt } from "@/config/servicePriceCatalog";
import { LucideIcon, Check, X, Star, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { useLocation } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import PageBreadcrumbs from "./PageBreadcrumbs";
import MidPriceCTA from "./MidPriceCTA";
import CategoryPricingBlock from "./CategoryPricingBlock";
import FacilitiesNav from "./FacilitiesNav";
import FacilitiesInlineLinks from "./FacilitiesInlineLinks";
import LocalServiceGallery from "./LocalServiceGallery";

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

export interface HowToStep {
  title: string;
  description: string;
}

export interface PriceRow {
  item: string;
  price: string;
  note?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AggregateRatingData {
  ratingValue: number;
  reviewCount: number;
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
  /** Long-form intro (250–400 words) for SEO depth. Rendered as paragraphs. */
  longIntro?: string | string[];
  /** Step-by-step "Como funciona" — also rendered as HowTo schema. */
  howToSteps?: HowToStep[];
  /** What's included in the service. */
  included?: string[];
  /** What's NOT included (manage expectations + reduce churn). */
  notIncluded?: string[];
  /** Reference price table. */
  priceTable?: PriceRow[];
  /** Preço mínimo (BRL) exposto no schema Offer. Se ausente, é derivado do priceTable. */
  offerMinPrice?: number;
  /** FAQ list — rendered visually + as FAQPage schema. */
  faqs?: FaqItem[];
  /** Aggregate rating injected into Service schema. */
  aggregateRating?: AggregateRatingData;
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
  longIntro,
  howToSteps,
  included,
  notIncluded,
  priceTable,
  offerMinPrice,
  faqs,
  aggregateRating,
  midSlot,
  extraSections,
}: ServicePageTemplateProps) => {
  const { pathname } = useLocation();
  // Bairros/cidades-âncora para malha interna contextual em cada serviço.
  const inlineLinks = [
    { to: "/cidades-atendidas", label: "Todas as cidades" },
    { to: "/bairros-atendidos", label: "Bairros atendidos" },
    { to: "/curitiba", label: "Curitiba" },
    { to: "/sao-jose-dos-pinhais", label: "São José dos Pinhais" },
    { to: "/pinhais", label: "Pinhais" },
    { to: "/colombo", label: "Colombo" },
    { to: "/araucaria", label: "Araucária" },
    { to: "/facilities", label: "Facilities (B2B)" },
    { to: "/facilities/condominios", label: "Condomínios" },
    { to: "/facilities/imobiliarias", label: "Imobiliárias" },
    { to: "/garantias", label: "Garantias 1–30 anos" },
  ].filter((l) => l.to !== pathname);

  const defaultBenefits = [
    "Profissionais qualificados",
    "Garantia no serviço",
    "Atendimento rápido",
    "Preço justo",
    "Equipamentos profissionais",
    "Orçamento sem compromisso",
  ];

  /**
   * Preço do Offer alinhado aos cards visíveis: usa `offerMinPrice` quando
   * informado, senão o menor valor da tabela de preços exibida na página.
   * Fallback: R$ 99,99 (mínimo de acionamento por até 30 minutos).
   */
  const parsedTablePrices = (priceTable ?? [])
    .map((r) => {
      const m = r.price.replace(/\./g, "").match(/(\d+),(\d{2})|(\d+)/);
      if (!m) return NaN;
      return m[1] ? Number(`${m[1]}.${m[2]}`) : Number(m[3]);
    })
    .filter((n) => Number.isFinite(n) && n > 0) as number[];
  const schemaMinPrice =
    offerMinPrice ?? (parsedTablePrices.length > 0 ? Math.min(...parsedTablePrices) : 99.99);
  const isInstallationService = /marido de aluguel/i.test(title);
  const schemaMinPriceLabel = isInstallationService ? `${INSTALLATION_PRICE_COPY}. Valor final sob orçamento; visita de diagnóstico quando aplicável.` : `Valor inicial a partir de R$ ${schemaMinPrice
    .toFixed(2)
    .replace(".", ",")}${
    schemaMinPrice === 99.99 ? " por até 30 minutos" : ""
  }. O valor final varia conforme complexidade, deslocamento e materiais.`;

  const serviceSchema = schemaData ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": schemaData.serviceName,
    "description": schemaData.serviceDescription,
    "url": schemaData.serviceUrl,
    "serviceType": schemaData.serviceType || schemaData.serviceName,
    "provider": {
      "@type": "LocalBusiness",
      "@id": "https://www.mestredosservicos.com.br/#organization",
      "name": "Mestre dos Serviços",
      "telephone": "+5541997452053",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Curitiba",
        "addressRegion": "PR",
        "addressCountry": "BR"
      },
      // Review snippets só são válidos em tipos suportados (LocalBusiness),
      // nunca no nó Service — daí o rating viver no provider.
      ...(aggregateRating
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: aggregateRating.ratingValue.toFixed(1),
              reviewCount: aggregateRating.reviewCount,
              bestRating: "5",
              worstRating: "1",
            },
          }
        : {}),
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
      "url": schemaData.serviceUrl,
      "price": schemaMinPrice.toFixed(2),
      "priceSpecification": {
        "@type": "PriceSpecification",
        "minPrice": schemaMinPrice.toFixed(2),
        "priceCurrency": "BRL",
        "description": schemaMinPriceLabel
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
    },
  } : null;

  const breadcrumbSchema = schemaData ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://www.mestredosservicos.com.br"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Serviços",
        "item": "https://www.mestredosservicos.com.br/servicos"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": schemaData.serviceName,
        "item": schemaData.serviceUrl
      }
    ]
  } : null;

  const howToSchema = howToSteps && howToSteps.length > 0 && schemaData
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: `Como contratar ${schemaData.serviceName}`,
        description: `Passo a passo para contratar ${schemaData.serviceName} com a Mestre dos Serviços.`,
        step: howToSteps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.description,
        })),
      }
    : null;

  const faqSchema = faqs && faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }
    : null;

  const introParagraphs = Array.isArray(longIntro)
    ? longIntro
    : longIntro
    ? longIntro.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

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
          {howToSchema && (
            <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
          )}
          {faqSchema && (
            <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
          )}
        </Helmet>
      )}
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="bg-hero py-16 md:py-24">
            <div className="container">
              <PageBreadcrumbs
                tone="inverted"
                className="mb-6"
                items={[
                  { name: "Início", href: "/" },
                  { name: "Serviços", href: "/servicos" },
                  { name: title },
                ]}
              />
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
                    placement="hero"
                    variant="hero"
                    size="lg"
                    noticeClassName="text-primary-foreground/70"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Bloco padronizado de pricing + custos */}
          <CategoryPricingBlock category={title} />

          {/* Long-form intro for SEO depth */}
          {introParagraphs.length > 0 && (
            <section className="py-12 bg-background">
              <div className="container">
                <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
                  {introParagraphs.map((p, i) => (
                    <p key={i} className="text-foreground/80 leading-relaxed mb-4 text-base md:text-lg">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          )}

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

          {/* Como funciona — HowTo */}
          {howToSteps && howToSteps.length > 0 && (
            <section className="py-16 bg-muted/30">
              <div className="container">
                <div className="max-w-4xl mx-auto">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">
                    Como funciona
                  </h2>
                  <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {howToSteps.map((step, i) => (
                      <li
                        key={i}
                        className="bg-card rounded-xl p-6 border border-border/50 shadow-card"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold flex-shrink-0">
                            {i + 1}
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                            <p className="text-foreground/70 text-sm leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          )}

          {/* Incluso / Não incluso */}
          {(included || notIncluded) && (
            <section className="py-16 bg-background">
              <div className="container">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                  {included && included.length > 0 && (
                    <div className="rounded-xl border border-border/50 p-6 bg-card">
                      <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
                        <Check className="h-5 w-5 text-secondary" /> Incluso no serviço
                      </h3>
                      <ul className="space-y-2">
                        {included.map((it, i) => (
                          <li key={i} className="flex items-start gap-2 text-foreground/80">
                            <Check className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {notIncluded && notIncluded.length > 0 && (
                    <div className="rounded-xl border border-border/50 p-6 bg-card">
                      <h3 className="font-display text-xl font-bold mb-4 flex items-center gap-2 text-foreground">
                        <X className="h-5 w-5 text-destructive" /> Não incluso
                      </h3>
                      <ul className="space-y-2">
                        {notIncluded.map((it, i) => (
                          <li key={i} className="flex items-start gap-2 text-foreground/80">
                            <X className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Tabela de preços de referência */}
          {priceTable && priceTable.length > 0 && (
            <section className="py-16 bg-muted/30">
              <div className="container">
                <div className="max-w-4xl mx-auto">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
                    Valores iniciais de referência
                  </h2>
                  <p className="text-center text-foreground/60 mb-8 text-sm">
                    {isInstallationService ? `${INSTALLATION_PRICE_COPY}.` : "Valor inicial a partir de R$ 99,99 (até 30 min)."} O valor final varia conforme complexidade, deslocamento e materiais — confirmado por escrito antes de iniciar.
                  </p>
                  <div className="overflow-hidden rounded-xl border border-border/50 bg-card">
                    <table className="w-full text-left">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground">Serviço</th>
                          <th className="px-4 py-3 text-sm font-semibold text-foreground text-right">Valor inicial</th>
                        </tr>
                      </thead>
                      <tbody>
                        {priceTable.map((row, i) => (
                          <tr key={i} className="border-t border-border/50">
                            <td className="px-4 py-3 text-foreground/90">
                              <div className="font-medium">{row.item}</div>
                              {row.note && (
                                <div className="text-xs text-foreground/60 mt-0.5">{row.note}</div>
                              )}
                            </td>
                            <td className="px-4 py-3 text-right font-semibold text-foreground">
                              {startingAt(row.price)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <PriceDisclaimer className="mt-4 justify-center text-center" />
                </div>
              </div>
            </section>
          )}

          {/* Aggregate rating visual */}
          {aggregateRating && (
            <section className="py-8 bg-background">
              <div className="container">
                <div className="max-w-3xl mx-auto flex items-center justify-center gap-3 text-foreground/80">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < Math.round(aggregateRating.ratingValue)
                            ? "h-5 w-5 fill-secondary text-secondary"
                            : "h-5 w-5 text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm">
                    <strong>{aggregateRating.ratingValue.toFixed(1)}/5</strong> com base em{" "}
                    {aggregateRating.reviewCount} avaliações
                  </span>
                </div>
              </div>
            </section>
          )}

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

          {/* FAQ */}
          {faqs && faqs.length > 0 && (
            <section className="py-16 bg-background">
              <div className="container">
                <div className="max-w-3xl mx-auto">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                    Perguntas frequentes
                  </h2>
                  <div className="space-y-3">
                    {faqs.map((f, i) => (
                      <details
                        key={i}
                        className="group rounded-xl border border-border/50 bg-card p-4 [&_summary::-webkit-details-marker]:hidden"
                      >
                        <summary className="cursor-pointer font-semibold text-foreground flex items-center justify-between gap-4">
                          <span>{f.question}</span>
                          <ChevronRight className="h-5 w-5 transition-transform group-open:rotate-90 text-foreground/60" />
                        </summary>
                        <p className="mt-3 text-foreground/80 leading-relaxed">{f.answer}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {extraSections}

          {/* Malha interna contextual: bairros, cidades e hubs B2B (Facilities). */}
          {inlineLinks.length > 0 && (
            <section className="py-8 bg-background">
              <div className="container max-w-4xl">
                <FacilitiesInlineLinks
                  title={`${title} também em bairros, cidades e Facilities`}
                  links={inlineLinks}
                />
              </div>
            </section>
          )}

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

          {/* CTA padrão de meio de página — R$ 99,99 + WhatsApp */}
          <MidPriceCTA service={title} />

          {/* CTA Final */}
          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Precisa deste serviço?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                {isInstallationService ? INSTALLATION_PRICE_COPY : <>Serviços a partir de <strong>R$ 99,99</strong> (até 30 minutos)</>}
              </p>
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService={title}
                  placement="final"
                  variant="default"
                  size="xl"
                  noticeClassName="text-secondary-foreground/80"
                />
              </div>
            </div>
          </section>
        <LocalServiceGallery city="Curitiba e Região" count={6} />
        </main>
        <FacilitiesNav currentPath={pathname} />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ServicePageTemplate;
