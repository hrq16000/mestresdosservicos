import { MapPin, MessageCircle, Phone, Check, Zap, Droplets, PaintBucket, Wrench, Monitor, Camera } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import LocalBusinessSchema from "./LocalBusinessSchema";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import MidPriceCTA from "./MidPriceCTA";
import LocalServiceGallery from "./LocalServiceGallery";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";
import { getBairroRoute, getBairroRoutesByCity } from "@/data/bairroRoutes";

interface NeighborhoodPageTemplateProps {
  neighborhood: string;
  city: string;
  citySlug: string;
}

const NeighborhoodPageTemplate = ({
  neighborhood,
  city,
  citySlug,
}: NeighborhoodPageTemplateProps) => {
  const services = [
    { icon: Zap, title: "Eletricista", href: "/eletrica" },
    { icon: Droplets, title: "Encanador", href: "/hidraulica" },
    { icon: PaintBucket, title: "Pintor", href: "/pintura" },
    { icon: Wrench, title: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { icon: Monitor, title: "Informática", href: "/informatica" },
    { icon: Camera, title: "CFTV", href: "/cftv" },
  ];

  // Só linkamos bairros com rota real registrada — evita 404 e URLs duplicadas.
  const nearby = getBairroRoutesByCity(citySlug).filter((r) => r.neighborhood !== neighborhood);
  const currentSlug = getBairroRoute(neighborhood, citySlug)?.slug;
  const canonical = currentSlug
    ? `https://www.mestredosservicos.com.br/bairro/${currentSlug}`
    : `https://www.mestredosservicos.com.br/${citySlug}`;

  const faqs = getLocalFaqs({ city, neighborhood });
  const faqSchema = buildLocalFaqSchema(faqs);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <LocalBusinessSchema
        name={`Mestre dos Serviços - ${neighborhood}, ${city}`}
        description={`Marido de aluguel, elétrica, hidráulica, pintura, montagem e informática no ${neighborhood} em ${city}. A partir de R$ 99,99.`}
        city={city}
        neighborhood={neighborhood}
        url={canonical}
        service="Marido de Aluguel"
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="bg-hero py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                Marido de Aluguel no {neighborhood}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-2">
                {city} - Mestre dos Serviços
              </p>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Serviços profissionais de elétrica, hidráulica, pintura, montagem, 
                informática e segurança no bairro {neighborhood} em {city}.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppCTAButton
                  defaultCity={city}
                  defaultNeighborhood={neighborhood}
                  placement="hero"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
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
                <Link to="/locais" itemProp="item" className="hover:text-primary">
                  <span itemProp="name">Locais</span>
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
              <span>/</span>
              <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                <span itemProp="name">{neighborhood}</span>
                <meta itemProp="position" content="4" />
              </li>
            </ol>
          </div>
        </nav>

        {/* Services */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 id="servicos-no-bairro" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Serviços no bairro {neighborhood}
            </h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              Conheça os serviços que <strong>atendemos no {neighborhood}</strong>, em {city}: clique e veja preços, prazos e como solicitar.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {services.map((service) => (
                <Link
                  key={service.href}
                  to={service.href}
                  title={`${service.title} no ${neighborhood}, ${city}`}
                  className="flex flex-col items-center gap-3 bg-muted/50 rounded-xl p-6 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
                >
                  <service.icon className="h-8 w-8 text-primary" />
                  <span className="font-medium text-foreground text-center">
                    {service.title} no {neighborhood}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria de serviços reais */}
        <LocalServiceGallery city={city} neighborhood={neighborhood} />

        {/* Atendemos este bairro */}
        <section id="atendemos-este-bairro" className="py-16 bg-background border-t border-border/40">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
                Atendemos este bairro: {neighborhood}, {city}
              </h2>
              <p className="text-center text-muted-foreground mb-8">
                Cobrimos todas as ruas do {neighborhood} e bairros vizinhos em {city}. Veja outras regiões com atendimento rápido:
              </p>
              {nearby.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {nearby.map((b) => (
                    <Link
                      key={b.slug}
                      to={`/bairro/${b.slug}`}
                      title={`Marido de aluguel no ${b.neighborhood}, ${city}`}
                      className="flex items-center gap-2 bg-card rounded-xl p-4 border border-border/50 hover:border-secondary/60 hover:shadow-card transition-all"
                    >
                      <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                      <span className="text-foreground text-sm">Marido de aluguel no {b.neighborhood}</span>
                    </Link>
                  ))}
                </div>
              )}
              <div className="mt-8 text-center">
                <Link to={`/${citySlug}`} className="text-primary hover:underline font-medium">
                  Ver todos os bairros atendidos em {city} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Por que contratar no {neighborhood}?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Atendimento rápido na região",
                  "Profissionais que conhecem o bairro",
                  "Sem taxa de deslocamento",
                  "Orçamento gratuito",
                  "Garantia no serviço",
                  "Pagamento facilitado",
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border/50"
                  >
                    <Check className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="faq" className="py-16 bg-background scroll-mt-20" aria-labelledby="faq-heading">
          <div className="container max-w-3xl">
            <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Perguntas frequentes — {neighborhood}, {city}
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

        {/* CTA padrão de meio de página */}
        <MidPriceCTA city={city} neighborhood={neighborhood} />

        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Precisa de um serviço no {neighborhood}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Serviços a partir de <strong>R$ 99,99</strong> (até 20 minutos)
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                defaultNeighborhood={neighborhood}
                placement="final"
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

export default NeighborhoodPageTemplate;
