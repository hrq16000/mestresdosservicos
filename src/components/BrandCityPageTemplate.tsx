import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Check, MapPin, ShieldCheck, Wrench } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import LocalBusinessSchema from "./LocalBusinessSchema";
import type { NicheKey } from "@/data/brandsByNiche";
import LocalServiceGallery from "./LocalServiceGallery";

interface BrandCityPageProps {
  brand: string;
  city: string;
  citySlug: string;
  niche: NicheKey;
  niceNiche: string; // ex: "CFTV", "Eletrodomésticos"
  /** Lista curta de serviços oferecidos para essa marca naquela cidade */
  services: string[];
  /** FAQ items específicos da marca */
  faqs?: { q: string; a: string }[];
}

const BrandCityPageTemplate = ({
  brand,
  city,
  citySlug,
  niche,
  niceNiche,
  services,
  faqs = [],
}: BrandCityPageProps) => {
  const slug = `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${citySlug}`;
  const url = `https://www.mestredosservicos.com.br/marca/${slug}`;
  const title = `${brand} em ${city} | Assistência ${niceNiche} — Mestre dos Serviços`;
  const description = `Atendimento ${brand} em ${city}: instalação, configuração e reparo de ${niceNiche.toLowerCase()}. Orçamento via WhatsApp a partir de R$ 99,99.`;

  const faqSchema = faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {faqSchema && (
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        )}
      </Helmet>
      <LocalBusinessSchema
        name={`${brand} em ${city} — Mestre dos Serviços`}
        description={description}
        city={city}
        url={url}
        service={`Assistência ${brand}`}
        brands={[brand]}
        niche={niche}
      />
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <MapPin className="h-3 w-3" /> {city} e Região
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Assistência {brand} em {city}
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg mb-6">
              Técnicos especializados em {brand} para {niceNiche.toLowerCase()} —
              instalação, configuração e reparo a partir de R$ 99,99.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                label={`Falar com técnico ${brand}`}
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/70"
              />
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              Serviços {brand} em {city}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {services.map((s) => (
                <div key={s} className="flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50">
                  <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 bg-muted/30">
          <div className="container max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <ShieldCheck className="h-7 w-7 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Garantia de Mão de Obra</h3>
                <p className="text-xs text-muted-foreground">Conforme CDC, com nota e termo de aceite.</p>
              </div>
              <div className="p-4">
                <Wrench className="h-7 w-7 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">Técnicos Treinados</h3>
                <p className="text-xs text-muted-foreground">Equipamentos {brand} originais e com diagnóstico documentado.</p>
              </div>
              <div className="p-4">
                <MapPin className="h-7 w-7 text-secondary mx-auto mb-2" />
                <h3 className="font-semibold mb-1">{city} e Região</h3>
                <p className="text-xs text-muted-foreground">Atendimento no mesmo dia em horário comercial.</p>
              </div>
            </div>
          </div>
        </section>

        {faqs.length > 0 && (
          <section className="py-12 bg-background">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
                Perguntas Frequentes — {brand} em {city}
              </h2>
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details key={i} className="bg-card rounded-lg border border-border/50 p-4">
                    <summary className="font-semibold cursor-pointer">{f.q}</summary>
                    <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="py-12 bg-secondary">
          <div className="container max-w-2xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Precisa de atendimento {brand} em {city}?
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              A partir de <strong>R$ 99,99</strong> · até 30 minutos · orçamento sem compromisso.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                label="Agendar via WhatsApp"
                variant="default"
                size="xl"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
            <p className="text-xs text-secondary-foreground/70 mt-4">
              Veja também:{" "}
              <Link to={`/${citySlug}`} className="underline">Serviços em {city}</Link>{" · "}
              <Link to="/contato" className="underline">Contato</Link>
            </p>
          </div>
        </section>
        <LocalServiceGallery city={city} count={6} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default BrandCityPageTemplate;
