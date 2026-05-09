import { Helmet } from "react-helmet-async";
import { Check, MessageCircle, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export interface ConstructionPageProps {
  title: string;
  h1: string;
  subtitle: string;
  description: string;
  slug: string; // e.g. /construcao/pedreiro
  heroImage: string; // Unsplash URL
  galleryImages: { src: string; alt: string }[];
  services: string[];
  faqs: { q: string; a: string }[];
  serviceName: string;
  metaDescription: string;
}

const ConstructionPageTemplate = ({
  title, h1, subtitle, description, slug, heroImage, galleryImages,
  services, faqs, serviceName, metaDescription,
}: ConstructionPageProps) => {
  const url = `https://mestredosservicos.com.br${slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h1,
    image: [heroImage, ...galleryImages.map(g => g.src)],
    datePublished: "2026-05-09",
    dateModified: "2026-05-09",
    author: { "@type": "Organization", name: "Mestre dos Serviços" },
    publisher: {
      "@type": "Organization",
      name: "Mestre dos Serviços",
      logo: { "@type": "ImageObject", url: "https://mestredosservicos.com.br/logo.png" }
    },
    description: metaDescription,
    mainEntityOfPage: url,
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: metaDescription,
    image: heroImage,
    url,
    provider: {
      "@type": "LocalBusiness",
      name: "Mestre dos Serviços",
      telephone: "+5541997452053",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Curitiba",
        addressRegion: "PR",
        addressCountry: "BR",
      },
    },
    areaServed: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    offers: { "@type": "Offer", price: "99.99", priceCurrency: "BRL" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://mestredosservicos.com.br" },
      { "@type": "ListItem", position: 2, name: "Construção", item: "https://mestredosservicos.com.br/construcao" },
      { "@type": "ListItem", position: 3, name: serviceName, item: url },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={heroImage} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={heroImage} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero with real image */}
          <section className="relative">
            <div className="absolute inset-0">
              <img src={heroImage} alt={h1} className="w-full h-full object-cover" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
            </div>
            <div className="relative container py-20 md:py-28">
              <nav className="text-xs text-primary-foreground/80 mb-4">
                <Link to="/" className="hover:underline">Início</Link>
                <span className="mx-2">/</span>
                <Link to="/construcao" className="hover:underline">Construção</Link>
                <span className="mx-2">/</span>
                <span>{serviceName}</span>
              </nav>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-3 max-w-3xl">
                {h1}
              </h1>
              <p className="text-secondary text-lg font-semibold mb-3">{subtitle}</p>
              <p className="text-primary-foreground/90 text-base md:text-lg max-w-2xl mb-6">{description}</p>
              <div className="flex flex-wrap gap-3">
                <WhatsAppCTAButton
                  defaultService={serviceName}
                  label="Pedir orçamento"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/80"
                />
                <a href="tel:+5541997452053">
                  <Button variant="outline" size="lg" className="gap-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10">
                    <Phone className="h-5 w-5" /> (41) 99745-2053
                  </Button>
                </a>
              </div>
              <div className="flex flex-wrap gap-4 mt-6 text-primary-foreground/90 text-sm">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Curitiba e Região</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Atendimento rápido</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Serviço com garantia</span>
              </div>
            </div>
          </section>

          {/* Services */}
          <section className="py-14 bg-background">
            <div className="container max-w-5xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">O que fazemos em {serviceName}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {services.map((s, i) => (
                  <div key={i} className="flex items-start gap-3 bg-muted/40 border border-border/50 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground text-sm md:text-base">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Gallery */}
          <section className="py-14 bg-muted/30">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">Trabalhos e referências</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {galleryImages.map((img, i) => (
                  <figure key={i} className="overflow-hidden rounded-xl border border-border/50 bg-card aspect-[4/3]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-14 bg-background">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">Perguntas frequentes</h2>
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details key={i} className="bg-muted/40 border border-border/50 rounded-xl p-4 group">
                    <summary className="font-semibold cursor-pointer text-foreground">{f.q}</summary>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-14 bg-secondary">
            <div className="container text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
                Vamos começar sua obra?
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                Orçamento sem compromisso • Atendimento em Curitiba e região
              </p>
              <WhatsAppCTAButton
                defaultService={serviceName}
                label="Falar no WhatsApp"
                variant="default"
                size="xl"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default ConstructionPageTemplate;