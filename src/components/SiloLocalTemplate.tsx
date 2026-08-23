import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Check, MapPin } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import LocalBusinessSchema from "./LocalBusinessSchema";
import LocalServiceGallery from "./LocalServiceGallery";
import { SILOS, SILO_CITIES, type SiloDef } from "@/data/silosLocais";

interface Props {
  silo: SiloDef;
  city?: string;
  citySlug?: string;
}

const SiloLocalTemplate = ({ silo, city, citySlug }: Props) => {
  const isHub = !city;
  const where = isHub ? "Curitiba e Região Metropolitana" : `${city}`;
  const url = isHub
    ? `https://www.mestredosservicos.com.br/${silo.slug}`
    : `https://www.mestredosservicos.com.br/${silo.slug}-${citySlug}`;
  const title = isHub
    ? `${silo.niceTitle} em Curitiba e Região | Mestre dos Serviços`
    : `${silo.title} em ${city} | Instalação e Manutenção — Mestre dos Serviços`;
  const description = isHub
    ? silo.hubDescription
    : `${silo.title} em ${city}: ${silo.hubDescription}`;

  const faqs = [
    {
      q: `Vocês atendem ${silo.title.toLowerCase()} em ${where}?`,
      a: `Sim, atendemos ${where} para instalação, manutenção e troca. Chame no WhatsApp para agenda no mesmo dia.`,
    },
    {
      q: `Quais marcas de ${silo.title.toLowerCase()} vocês trabalham?`,
      a: `Trabalhamos com Intelbras, HDL, JFL, ECP, Amelco, Khronos, Líder, PPA, Genno e Garnet — entre outras compatíveis com o sistema atual.`,
    },
    {
      q: `Qual o valor mínimo do serviço?`,
      a: `O atendimento começa em R$ 99,99 cobrindo visita + até 30 minutos de mão de obra. Peças e tempo extra são orçados antes da execução (CDC).`,
    },
    {
      q: `Vocês emitem nota e dão garantia?`,
      a: `Sim, emitimos nota e garantimos a mão de obra conforme o Código de Defesa do Consumidor. Peças seguem garantia do fabricante.`,
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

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
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <LocalBusinessSchema
        name={`${silo.title} em ${where} — Mestre dos Serviços`}
        description={description}
        city={city || "Curitiba"}
        url={url}
        service={silo.title}
        niche={silo.niche}
      />
      <Header />
      <main id="main-content" className="flex-1">
        <section className="bg-hero py-12 md:py-20">
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 bg-secondary/20 text-secondary px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <MapPin className="h-3 w-3" /> {where}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              {silo.title} em {where}
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg mb-6">
              {description}
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city || "Curitiba"}
                label={`Falar sobre ${silo.title}`}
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
              O que está incluso
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {silo.bullets.map((b) => (
                <div key={b} className="flex items-start gap-3 bg-muted/40 p-4 rounded-lg border border-border/50">
                  <Check className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {isHub && (
          <section className="py-12 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="font-display text-xl md:text-2xl font-bold mb-4 text-center">
                {silo.title} por cidade
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {SILO_CITIES.map((c) => (
                  <Link
                    key={c.citySlug}
                    to={`/${silo.slug}-${c.citySlug}`}
                    className="bg-card border border-border/50 px-3 py-2 rounded-lg text-sm hover:border-secondary/60"
                  >
                    {silo.title} em {c.city}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <LocalServiceGallery
          city={isHub ? "Curitiba e Região Metropolitana" : (city as string)}
          count={4}
          title={`${silo.title} em ${where}: fotos de atendimentos`}
        />

        <section className="py-12 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              Perguntas Frequentes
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

        <section className="py-10 bg-muted/30">
          <div className="container max-w-3xl text-center">
            <h3 className="font-semibold mb-3">Veja também</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {silo.related.map((r) => (
                <Link key={r.href} to={r.href} className="underline text-sm">
                  {r.label}
                </Link>
              ))}
              {!isHub && (
                <Link to={`/${silo.slug}`} className="underline text-sm font-semibold">
                  Hub {silo.title}
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="py-12 bg-secondary">
          <div className="container max-w-2xl text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-3">
              Solicite um orçamento de {silo.title.toLowerCase()}
            </h2>
            <p className="text-secondary-foreground/80 mb-5">
              A partir de <strong>R$ 99,99</strong> · até 30 minutos · resposta rápida.
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city || "Curitiba"}
                label="Agendar via WhatsApp"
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
  );
};

export default SiloLocalTemplate;
