import PriceDisclaimer from "@/components/PriceDisclaimer";
import { startingAt } from "@/config/servicePriceCatalog";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Clock, ShieldCheck, type LucideIcon } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import PriceWhatsAppCTA from "@/components/PriceWhatsAppCTA";
import NetworkPeripheralsSection from "@/components/NetworkPeripheralsSection";

const SITE = "https://www.mestredosservicos.com.br";

export interface TVPriceRow {
  item: string;
  price: string;
  duration: string;
}

export interface TVFaqEntry {
  q: string;
  a: string;
}

export interface TVGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface TVServicePageProps {
  slug: string;               // ex.: "conserto-tv-smart-sao-jose-dos-pinhais"
  serviceType: string;        // "Conserto de TV Smart"
  serviceTitle: string;       // "Conserto de TV Smart em São José dos Pinhais"
  metaTitle: string;
  metaDescription: string;
  city: string;               // "São José dos Pinhais"
  neighborhood?: string;      // opcional (páginas por bairro)
  icon: LucideIcon;
  heroHighlight: string;
  heroSubtitle: string;
  priceTable: TVPriceRow[];
  priceFootnote?: string;
  faqs: TVFaqEntry[];
  brands?: string[];
  breadcrumbParentName: string;
  breadcrumbParentUrl: string;
  waMessage: string;
  gallery?: TVGalleryImage[];
  relatedLinks?: { label: string; to: string }[];
  aggregate?: { rating: string; count: string };
  finalCtaTitle?: string;
  finalCtaSubtitle?: string;
  /** Renderiza o bloco de impressoras/periféricos tratados como dispositivos de rede. */
  showNetworkPeripherals?: boolean;
}

function buildSchemas(props: TVServicePageProps) {
  const url = `${SITE}/${props.slug}`;
  const provider = {
    "@type": "LocalBusiness",
    name: "Mestre dos Serviços",
    url: SITE,
    telephone: "+5541997452053",
    address: {
      "@type": "PostalAddress",
      addressLocality: props.city,
      addressRegion: "PR",
      addressCountry: "BR",
    },
    // Review snippets só valem em tipos suportados como LocalBusiness.
    ...(props.aggregate && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: props.aggregate.rating,
        reviewCount: props.aggregate.count,
        bestRating: "5",
      },
    }),
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: props.serviceType,
    name: props.serviceTitle,
    description: props.metaDescription,
    provider,
    areaServed: props.neighborhood
      ? { "@type": "Place", name: `${props.neighborhood}, ${props.city}` }
      : { "@type": "City", name: props.city },
    url,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "BRL",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "BRL",
        minPrice: "99.99",
        description: "A partir de R$ 99,99 (diagnóstico em domicílio)",
      },
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: props.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: props.breadcrumbParentName, item: `${SITE}${props.breadcrumbParentUrl}` },
      { "@type": "ListItem", position: 3, name: props.serviceTitle, item: url },
    ],
  };
  return { url, service, faq, breadcrumb };
}

export default function TVServicePageTemplate(props: TVServicePageProps) {
  const Icon = props.icon;
  const { url, service, faq, breadcrumb } = buildSchemas(props);
  const waHref = `https://wa.me/5541997452053?text=${encodeURIComponent(props.waMessage)}`;

  return (
    <>
      <Helmet>
        <title>{props.metaTitle}</title>
        <meta name="description" content={props.metaDescription} />
        <link rel="canonical" href={url} />
        <script type="application/ld+json">{JSON.stringify(service)}</script>
        <script type="application/ld+json">{JSON.stringify(faq)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-hero py-16 md:py-24">
            <div className="container max-w-3xl mx-auto text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Icon className="h-10 w-10 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                {props.serviceTitle}
              </h1>
              <p className="text-xl text-secondary font-semibold mb-4">{props.heroHighlight}</p>
              <p className="text-primary-foreground/80 text-lg mb-6">{props.heroSubtitle}</p>
              <WhatsAppCTAButton
                placement="hero"
                variant="hero"
                size="xl"
                defaultCity={props.city}
                defaultNeighborhood={props.neighborhood}
                defaultService={props.serviceType}
                noticeClassName="text-primary-foreground/70"
              />
              <div className="mt-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-primary-foreground/90 underline underline-offset-4 hover:text-secondary"
                >
                  Ou envie mensagem pronta: “{props.waMessage.slice(0, 60)}…”
                </a>
              </div>
            </div>
          </section>

          <section className="py-16 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Valores iniciais e duração estimada em {props.neighborhood ? `${props.neighborhood}, ` : ""}
                {props.city}
              </h2>
              <div className="rounded-xl border bg-card overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-4 text-sm font-semibold">Serviço</th>
                      <th className="p-4 text-sm font-semibold">Valor inicial</th>
                      <th className="p-4 text-sm font-semibold">Duração</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.priceTable.map((r) => (
                      <tr key={r.item} className="border-t">
                        <td className="p-4">{r.item}</td>
                        <td className="p-4 font-semibold text-primary">{startingAt(r.price)}</td>
                        <td className="p-4 text-muted-foreground">
                          <span className="inline-flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {r.duration}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <PriceDisclaimer className="mt-4 justify-center text-center" />
              {props.priceFootnote && (
                <p className="text-xs text-muted-foreground mt-3">{props.priceFootnote}</p>
              )}
            </div>
          </section>

          {props.gallery && props.gallery.length > 0 && (
            <section className="py-16 bg-muted/40">
              <div className="container max-w-5xl">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  O que está incluso no atendimento
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {props.gallery.map((img) => (
                    <figure key={img.src} className="bg-card rounded-xl overflow-hidden border shadow-card">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        width={640}
                        height={480}
                        className="w-full h-40 md:h-48 object-cover"
                      />
                      <figcaption className="p-3 text-sm text-muted-foreground text-center">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          {props.brands && props.brands.length > 0 && (
            <section className="py-14 bg-background">
              <div className="container max-w-4xl">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                  Marcas atendidas
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {props.brands.map((b) => (
                    <div key={b} className="bg-card rounded-xl p-4 text-center border shadow-card">
                      <span className="font-semibold text-foreground">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {props.showNetworkPeripherals && <NetworkPeripheralsSection city={props.city} />}

          <section className="py-16 bg-muted/50">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Perguntas frequentes
              </h2>
              <div className="space-y-4">
                {props.faqs.map((f) => (
                  <details key={f.q} className="bg-card rounded-xl border p-5">
                    <summary className="cursor-pointer font-semibold">{f.q}</summary>
                    <p className="mt-3 text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {props.relatedLinks && props.relatedLinks.length > 0 && (
            <section className="py-12 bg-background">
              <div className="container max-w-4xl">
                <h2 className="font-display text-xl md:text-2xl font-bold text-center mb-6">
                  Também atendemos por perto
                </h2>
                <ul className="flex flex-wrap justify-center gap-2">
                  {props.relatedLinks.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="inline-block px-4 py-2 rounded-full border bg-card hover:bg-secondary/10 text-sm"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <section className="py-16 bg-secondary">
            <div className="container text-center">
              <ShieldCheck className="h-10 w-10 text-secondary-foreground mx-auto mb-3" />
              <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-2">
                {props.finalCtaTitle ?? `Atendimento no mesmo dia em ${props.city}`}
              </h2>
              <p className="text-secondary-foreground/80 mb-6">
                {props.finalCtaSubtitle ?? "Envie foto/vídeo do defeito pelo WhatsApp e receba parecer técnico antes da visita."}
              </p>
              <WhatsAppCTAButton
                placement="final"
                variant="default"
                size="xl"
                defaultCity={props.city}
                defaultNeighborhood={props.neighborhood}
                defaultService={props.serviceType}
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </section>
        </main>
        <PriceWhatsAppCTA />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}