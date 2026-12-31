import { MapPin, MessageCircle, Phone, Check, Zap, Droplets, PaintBucket, Wrench, Monitor, Camera, Armchair, Star, ShieldCheck, Clock, BadgeCheck, ChevronRight } from "lucide-react";
import { Link, useLocation } from "@/lib/router-compat";
import { Helmet } from "@/lib/helmet-compat";
import { Button } from "@/components/ui/button";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import LocalBusinessSchema from "./LocalBusinessSchema";
import FacilitiesNav from "./FacilitiesNav";
import LocalServiceGallery from "./LocalServiceGallery";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";
import type { NicheKey } from "@/data/brandsByNiche";
import { getCityProfile } from "@/data/cityProfiles";
import { cityMinimumCents, cityHasNoEmergency } from "@/config/cityMinimums";
import { formatInstallationCents } from "@/lib/installationQuote";

interface NeighborhoodLink {
  name: string;
  href: string;
}

interface LocationPageTemplateProps {
  city: string;
  neighborhoods: string[];
  metaTitle?: string;
  metaDescription?: string;
}

const LocationPageTemplate = ({
  city,
  neighborhoods,
}: LocationPageTemplateProps) => {
  const { pathname } = useLocation();
  const citySlug = city
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const profile = getCityProfile(city);
  const allNiches: NicheKey[] = [
    "eletrica", "hidraulica", "pintura", "marido-aluguel",
    "informatica", "cftv", "seguranca", "interfonia", "alarmes",
    "eletronicos", "climatizacao",
  ];
  const services = [
    { icon: Zap, title: "Elétrica", href: "/eletrica" },
    { icon: Droplets, title: "Hidráulica", href: "/hidraulica" },
    { icon: PaintBucket, title: "Pintura", href: "/pintura" },
    { icon: Wrench, title: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { icon: Monitor, title: "TI & Informática", href: "/informatica" },
    { icon: Camera, title: "CFTV & Segurança", href: "/cftv" },
  ];

  // Links de montagem de móveis por cidade
  const montagemMoveisLinks: Record<string, NeighborhoodLink[]> = {
    "Curitiba": [
      { name: "Centro", href: "/montagem-moveis-centro-curitiba" },
      { name: "Batel", href: "/montagem-moveis-batel-curitiba" },
      { name: "Água Verde", href: "/montagem-moveis-agua-verde-curitiba" },
      { name: "Portão", href: "/montagem-moveis-portao-curitiba" },
      { name: "Santa Felicidade", href: "/montagem-moveis-santa-felicidade-curitiba" },
      { name: "Boqueirão", href: "/montagem-moveis-boqueirao-curitiba" },
      { name: "Xaxim", href: "/montagem-moveis-xaxim-curitiba" },
      { name: "Cajuru", href: "/montagem-moveis-cajuru-curitiba" },
      { name: "Boa Vista", href: "/montagem-moveis-boa-vista-curitiba" },
      { name: "Bacacheri", href: "/montagem-moveis-bacacheri-curitiba" },
      { name: "Novo Mundo", href: "/montagem-moveis-novo-mundo-curitiba" },
      { name: "Pinheirinho", href: "/montagem-moveis-pinheirinho-curitiba" },
      { name: "Capão Raso", href: "/montagem-moveis-capao-raso-curitiba" },
      { name: "Sítio Cercado", href: "/montagem-moveis-sitio-cercado-curitiba" },
      { name: "CIC", href: "/montagem-moveis-cic-curitiba" },
      { name: "Tatuquara", href: "/montagem-moveis-tatuquara-curitiba" },
      { name: "Uberaba", href: "/montagem-moveis-uberaba-curitiba" },
      { name: "Bigorrilho", href: "/montagem-moveis-bigorrilho-curitiba" },
      { name: "Cristo Rei", href: "/montagem-moveis-cristo-rei-curitiba" },
      { name: "Mercês", href: "/montagem-moveis-merces-curitiba" },
      { name: "Jardim Botânico", href: "/montagem-moveis-jardim-botanico-curitiba" },
      { name: "Cabral", href: "/montagem-moveis-cabral-curitiba" },
      { name: "Juvevê", href: "/montagem-moveis-juveve-curitiba" },
    ],
    "São José dos Pinhais": [
      { name: "Centro", href: "/montagem-moveis-centro-sao-jose-dos-pinhais" },
      { name: "Afonso Pena", href: "/montagem-moveis-afonso-pena-sao-jose" },
      { name: "Guatupê", href: "/montagem-moveis-guatupe-sao-jose" },
      { name: "Cidade Jardim", href: "/montagem-moveis-cidade-jardim-sao-jose" },
      { name: "Boqueirão", href: "/montagem-moveis-boqueirao-sao-jose" },
      { name: "Cruzeiro", href: "/montagem-moveis-cruzeiro-sao-jose" },
      { name: "Pedro Moro", href: "/montagem-moveis-pedro-moro-sao-jose" },
      { name: "Ipê", href: "/montagem-moveis-ipe-sao-jose" },
      { name: "Colônia Rio Grande", href: "/montagem-moveis-colonia-rio-grande-sao-jose" },
      { name: "Aristocrata", href: "/montagem-moveis-aristocrata-sao-jose" },
    ],
    "Colombo": [
      { name: "Centro", href: "/montagem-moveis-centro-colombo" },
      { name: "Maracanã", href: "/montagem-moveis-maracana-colombo" },
      { name: "Atuba", href: "/montagem-moveis-atuba-colombo" },
      { name: "Roça Grande", href: "/montagem-moveis-roca-grande-colombo" },
      { name: "Osasco", href: "/montagem-moveis-osasco-colombo" },
      { name: "Palmital", href: "/montagem-moveis-palmital-colombo" },
      { name: "Guaraituba", href: "/montagem-moveis-guaraituba-colombo" },
      { name: "Alto Maracanã", href: "/montagem-moveis-alto-maracana-colombo" },
    ],
    "Pinhais": [
      { name: "Centro", href: "/montagem-moveis-centro-pinhais" },
      { name: "Vargem Grande", href: "/montagem-moveis-vargem-grande-pinhais" },
      { name: "Weissópolis", href: "/montagem-moveis-weissopolis-pinhais" },
      { name: "Emiliano Perneta", href: "/montagem-moveis-emiliano-perneta-pinhais" },
      { name: "Estância Pinhais", href: "/montagem-moveis-estancia-pinhais" },
      { name: "Maria Antonieta", href: "/montagem-moveis-maria-antonieta-pinhais" },
      { name: "Vila Tarumã", href: "/montagem-moveis-vila-taruma-pinhais" },
    ],
    "Araucária": [
      { name: "Centro", href: "/montagem-moveis-centro-araucaria" },
      { name: "Chapada", href: "/montagem-moveis-chapada-araucaria" },
      { name: "Iguaçu", href: "/montagem-moveis-iguacu-araucaria" },
      { name: "Costeira", href: "/montagem-moveis-costeira-araucaria" },
      { name: "Thomaz Coelho", href: "/montagem-moveis-thomaz-coelho-araucaria" },
      { name: "Cachoeira", href: "/montagem-moveis-cachoeira-araucaria" },
    ],
    "Campo Largo": [
      { name: "Centro", href: "/montagem-moveis-centro-campo-largo" },
      { name: "Ferraria", href: "/montagem-moveis-ferraria-campo-largo" },
      { name: "Rondinha", href: "/montagem-moveis-rondinha-campo-largo" },
      { name: "São Silvestre", href: "/montagem-moveis-sao-silvestre-campo-largo" },
      { name: "Jardim Bom Pastor", href: "/montagem-moveis-jardim-bom-pastor-campo-largo" },
    ],
  };

  const cityMontagemLinks = montagemMoveisLinks[city] || [];

  // bairro slug helper para gerar links /tecnicos/marido/<bairro>-<cidade>
  const bairroSlug = (b: string) =>
    b.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const canonical = `https://www.mestredosservicos.com.br/${citySlug}`;

  // JSON-LD: Breadcrumb + FAQPage
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
      { "@type": "ListItem", position: 2, name: "Cobertura", item: "https://www.mestredosservicos.com.br/locais" },
      { "@type": "ListItem", position: 3, name: city, item: canonical },
    ],
  };
  // FAQ localizada: perfil da cidade (quando existir) + base padrão, sem duplicar perguntas.
  const profileFaq = profile?.faq ?? [];
  const faqs = [
    ...profileFaq,
    ...getLocalFaqs({ city }).filter((g) => !profileFaq.some((p) => p.q === g.q)),
  ];
  const faqLd = buildLocalFaqSchema(faqs);

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <link rel="canonical" href={canonical} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>
      <LocalBusinessSchema
        name={`Mestre dos Serviços em ${city}`}
        description={`Serviços de elétrica, hidráulica, pintura, marido de aluguel, informática, CFTV, alarmes e interfonia em ${city} e região metropolitana de Curitiba.`}
        city={city}
        url={`https://www.mestredosservicos.com.br/${citySlug}`}
        niches={allNiches}
      />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Breadcrumb visível */}
        <nav aria-label="Breadcrumb" className="container pt-4">
          <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <li><Link to="/" className="hover:underline">Início</Link></li>
            <li><ChevronRight className="h-3 w-3" /></li>
            <li><Link to="/locais" className="hover:underline">Cobertura</Link></li>
            <li><ChevronRight className="h-3 w-3" /></li>
            <li className="text-foreground font-medium">{city}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="bg-hero py-12 md:py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
                {profile?.introTitle || `Marido de Aluguel em ${city}`}
              </h1>
              <p className="text-secondary text-xl font-semibold mb-4">
                Mestre dos Serviços — atendimento desde 1999
              </p>
              <p className="text-primary-foreground/80 text-base md:text-lg mb-6">
                Eletricista, encanador, pintor, montagem de móveis, CFTV, TI e conserto de eletrônicos em {city} e
                bairros vizinhos. A partir de <strong>R$ 99,99</strong>, com nota fiscal e garantia mínima de 90 dias.
              </p>
              {profile?.highlights && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6 text-left">
                  {profile.highlights.map((h) => (
                    <div key={h.label} className="rounded-lg bg-primary-foreground/10 border border-primary-foreground/15 p-2.5">
                      <div className="text-[10px] uppercase tracking-wide text-secondary font-semibold">{h.label}</div>
                      <div className="text-sm font-bold text-primary-foreground leading-tight">{h.value}</div>
                    </div>
                  ))}
                </div>
              )}
              {cityMinimumCents(city) > 0 && (
                <div className="rounded-lg border border-secondary/40 bg-secondary/10 p-3 mb-6 text-left">
                  <p className="text-sm font-semibold text-primary-foreground">
                    Mínimo em {city}: {formatInstallationCents(cityMinimumCents(city))} para qualquer serviço.
                  </p>
                  <p className="text-xs text-primary-foreground/80 mt-1">
                    Vale para todo atendimento na cidade — inclusive diagnóstico de TV ou arrumar um PC.
                    {cityHasNoEmergency(city)
                      ? ` Não atendemos emergência em ${city}: somente agendamento conforme disponibilidade.`
                      : ""}
                  </p>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppCTAButton
                  defaultCity={city}
                  placement="hero"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Intro / texto longo (SEO) */}
        {profile?.introBody && (
          <section className="py-10 md:py-14 bg-background">
            <div className="container max-w-3xl">
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                {profile.introBody.map((p, i) => (
                  <p key={i} className="text-foreground/85 leading-relaxed mb-4 text-[15px] md:text-base">{p}</p>
                ))}
              </div>
              <div className="grid sm:grid-cols-3 gap-3 mt-6">
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <ShieldCheck className="h-5 w-5 text-primary mb-2" />
                  <p className="text-sm font-semibold">Garantia 90 dias</p>
                  <p className="text-xs text-muted-foreground">Conforme CDC, em toda mão-de-obra.</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <Clock className="h-5 w-5 text-primary mb-2" />
                  <p className="text-sm font-semibold">{cityHasNoEmergency(city) ? "Com agendamento" : "Mesmo dia ou 24h"}</p>
                  <p className="text-xs text-muted-foreground">{cityHasNoEmergency(city) ? "Conforme disponibilidade; sem emergência." : "Conforme demanda e localização."}</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-4">
                  <BadgeCheck className="h-5 w-5 text-primary mb-2" />
                  <p className="text-sm font-semibold">Nota fiscal</p>
                  <p className="text-xs text-muted-foreground">PF, PJ e faturamento corporativo.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Services */}
        <section className="py-16 bg-background">
          <div className="container">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Serviços Disponíveis em {city}
            </h2>
            {profile?.topServices ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {profile.topServices.map((s) => (
                  <Link
                    key={s.href + s.title}
                    to={s.href}
                    className="bg-muted/40 rounded-xl p-4 border border-border/50 hover:border-primary/50 hover:shadow-card transition-all flex flex-col"
                  >
                    <div className="text-sm font-semibold text-foreground mb-1">{s.title}</div>
                    <div className="text-xs text-muted-foreground mb-2 flex-1">{s.note}</div>
                    <div className="text-xs font-bold text-primary">a partir de {s.from}</div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    to={service.href}
                    className="flex flex-col items-center gap-3 bg-muted/50 rounded-xl p-6 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
                  >
                    <service.icon className="h-8 w-8 text-primary" />
                    <span className="font-medium text-foreground">{service.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Como funciona */}
        <section className="py-12 bg-muted/40">
          <div className="container max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Como funciona o atendimento em {city}
            </h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { n: 1, t: "Conte pelo WhatsApp", d: "Descreva o problema com fotos. Respondemos em minutos com a faixa de preço." },
                cityHasNoEmergency(city)
                  ? { n: 2, t: "Agende o atendimento", d: `Data combinada conforme disponibilidade. Mínimo de ${formatInstallationCents(cityMinimumCents(city))} em ${city}; sem atendimento de emergência.` }
                  : { n: 2, t: "Agende ou peça emergência", d: "Para o mesmo dia ou data combinada. Visita técnica R$ 99,99 (abatido se aprovado)." },
                { n: 3, t: "Orçamento aprovado", d: "Diagnóstico no local, escopo e preço fechado. Você aprova antes de começar." },
                { n: 4, t: "Execução e garantia", d: "Serviço concluído, recibo/NF, 90 dias de garantia em mão-de-obra." },
              ].map((s) => (
                <li key={s.n} className="rounded-xl bg-card border border-border p-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center mb-2">{s.n}</div>
                  <div className="font-semibold text-foreground text-sm mb-1">{s.t}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{s.d}</div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Neighborhoods */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
              Bairros Atendidos em {city}
            </h2>
            <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto mb-6">
              Toque no bairro para ver o eletricista, encanador, marido de aluguel e mais perto de você.
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
              {neighborhoods.map((neighborhood, index) => (
                <Link
                  key={index}
                  to={`/tecnicos/marido-de-aluguel/${bairroSlug(neighborhood)}`}
                  className="flex items-center gap-1.5 bg-card rounded-full px-3 py-1.5 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-xs font-medium"
                >
                  <Check className="h-3 w-3 text-secondary" />
                  <span className="text-foreground">{neighborhood}</span>
                </Link>
              ))}
            </div>
            {/* CTA do meio: convida para WhatsApp após mostrar bairros */}
            <div className="mt-10 flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                placement="mid"
                variant="hero"
                size="lg"
                showNotice={false}
              />
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        {profile?.testimonials && profile.testimonials.length > 0 && (
          <section className="py-14 bg-background">
            <div className="container max-w-5xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-2">
                O que dizem nossos clientes em {city}
              </h2>
              <div className="flex items-center justify-center gap-1 mb-8 text-secondary">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                <span className="text-xs text-muted-foreground ml-2">Avaliação média 4,9/5</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {profile.testimonials.map((t, i) => (
                  <figure key={i} className="rounded-xl border border-border bg-card p-5">
                    <div className="flex gap-0.5 mb-2 text-secondary">
                      {[1,2,3,4,5].map(j => <Star key={j} className="h-3.5 w-3.5 fill-current" />)}
                    </div>
                    <blockquote className="text-sm text-foreground/85 leading-relaxed">"{t.quote}"</blockquote>
                    <figcaption className="mt-3 text-xs text-muted-foreground">
                      <strong className="text-foreground">{t.name}</strong> — {t.neighborhood} · {t.service}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Montagem de Móveis por Bairro */}
        {cityMontagemLinks.length > 0 && (
          <section className="py-16 bg-background">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Armchair className="h-8 w-8 text-primary" />
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-center">
                    Montagem de Móveis em {city}
                  </h2>
                </div>
                <p className="text-muted-foreground text-center mb-8">
                  Montador de móveis profissional nos principais bairros de {city}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cityMontagemLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="flex items-center gap-2 bg-muted/50 rounded-lg px-4 py-3 border border-border/50 hover:border-secondary/50 hover:shadow-card transition-all"
                    >
                      <Armchair className="h-5 w-5 text-secondary" />
                      <span className="text-sm font-medium text-foreground">{link.name}</span>
                    </Link>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <Link
                    to="/montagem-moveis"
                    className="text-primary hover:text-primary/80 font-medium underline underline-offset-4"
                  >
                    Ver todos os serviços de montagem de móveis →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Galeria de serviços reais */}
        <LocalServiceGallery city={city} />

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="py-14 bg-muted/40">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
                Perguntas frequentes — {city}
              </h2>
              <div className="space-y-3">
                {faqs.map((f, i) => (
                  <details key={i} className="group rounded-xl border border-border bg-card p-4 open:shadow-card">
                    <summary className="font-semibold text-foreground cursor-pointer text-sm md:text-base flex items-center justify-between gap-2">
                      {f.q}
                      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 text-sm text-foreground/80 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Cidades vizinhas */}
        {profile?.nearby && profile.nearby.length > 0 && (
          <section className="py-12 bg-background">
            <div className="container max-w-4xl">
              <h2 className="font-display text-xl md:text-2xl font-bold text-center mb-6">
                Atendemos também na Região Metropolitana
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {profile.nearby.map((n) => (
                  <Link
                    key={n.href}
                    to={n.href}
                    className="inline-flex items-center gap-1.5 bg-muted/50 rounded-full px-4 py-2 border border-border hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium"
                  >
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {n.city}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
              Precisa de um serviço em {city}?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Serviços a partir de <strong>R$ 99,99</strong> (até 20 minutos)
            </p>
            <div className="flex justify-center">
              <WhatsAppCTAButton
                defaultCity={city}
                placement="final"
                variant="default"
                size="xl"
                noticeClassName="text-secondary-foreground/80"
              />
            </div>
          </div>
        </section>
      </main>
      <FacilitiesNav currentPath={pathname} />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default LocationPageTemplate;
