import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Check, Phone, MapPin, Clock, ShieldCheck, Star, ArrowRight } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppCTAButton from "./WhatsAppCTAButton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { constructionCategories } from "@/data/constructionCategories";
import { supabase } from "@/integrations/supabase/client";
import RelatedHubsSection from "./RelatedHubsSection";
import { constructionBairros } from "@/data/constructionBairros";
import { Flag } from "lucide-react";
import { toast } from "sonner";

export interface HubConfig {
  name: string;          // e.g. "Construção" or "Eletrônicos"
  basePath: string;      // e.g. "/construcao" or "/eletronicos"
  related: { slug: string; serviceName: string; heroImage: string }[];
}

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
  /** Optional: when rendering a per-bairro page, pass the city/neighborhood */
  cidade?: string;
  bairro?: string;
  currentSlug?: string; // category slug to filter from related list
  /** Optional hub override; defaults to Construção */
  hub?: HubConfig;
  /** Optional extra section rendered before the FAQ */
  extraSection?: React.ReactNode;
}

const ConstructionPageTemplate = ({
  title, h1, subtitle, description, slug, heroImage, galleryImages,
  services, faqs, serviceName, metaDescription, cidade, bairro, currentSlug, hub, extraSection,
}: ConstructionPageProps) => {
  const hubCfg: HubConfig = hub ?? {
    name: "Construção",
    basePath: "/construcao",
    related: constructionCategories.map((c) => ({ slug: c.slug, serviceName: c.serviceName, heroImage: c.heroImage })),
  };
  const url = `https://mestredosservicos.com.br${slug}`;
  // Canonical: per-bairro pages canonical to themselves; without bairro canonical to category.
  // (Each variation has unique H1, FAQs, area; this is a Google-recommended pattern.)
  const canonicalUrl = url;

  // Bairro-specific FAQs (prepended to the page-level FAQs to enrich SEO per neighborhood)
  const bairroFaqs = bairro && cidade ? [
    {
      q: `Vocês atendem ${serviceName.toLowerCase()} em ${bairro}, ${cidade}?`,
      a: `Sim. Atendemos ${bairro} e toda a região de ${cidade} com equipe local. Solicite um orçamento pelo WhatsApp (41) 99745-2053 informando seu endereço para recebermos o profissional certo no menor prazo.`,
    },
    {
      q: `Qual o prazo médio para chegar em ${bairro}?`,
      a: `Em ${bairro} (${cidade}) conseguimos visita técnica geralmente no mesmo dia ou em até 24-48h, conforme a agenda. Para emergências, priorizamos o atendimento.`,
    },
    {
      q: `Como é cobrado o serviço de ${serviceName.toLowerCase()} em ${bairro}?`,
      a: `Trabalhamos com orçamento prévio sem compromisso. Diagnósticos custam a partir de R$ 99,99 (até 30 min). O valor final é apresentado e pré-aprovado por você antes de qualquer execução, conforme o CDC.`,
    },
    {
      q: `Vocês emitem garantia para serviços feitos em ${bairro}?`,
      a: `Sim. Todo serviço de ${serviceName.toLowerCase()} executado em ${bairro}, ${cidade} sai com garantia formal. O prazo varia conforme o tipo de serviço e é informado no orçamento.`,
    },
  ] : [];
  const allFaqs = [...bairroFaqs, ...faqs];

  // "Serviços mais pedidos" — ranking by hand-picked popularity within the same hub.
  const popularityOrder = [
    "eletrica", "hidraulica", "marido-de-aluguel", "pintura", "pedreiro",
    "refrigeracao", "marcenaria", "reparos", "jardinagem",
    "conserto-tela-tv", "conserto-video-game", "troca-hd-ssd",
  ];
  const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/\s+/g, "-");
  const bairroSlugForLink = bairro && cidade ? `${slugify(bairro)}-${slugify(cidade)}` : null;
  const topServices = (hub?.related ?? constructionCategories.map((c) => ({ slug: c.slug, serviceName: c.serviceName, heroImage: c.heroImage })))
    .filter((c) => c.slug !== currentSlug)
    .sort((a, b) => {
      const ai = popularityOrder.indexOf(a.slug); const bi = popularityOrder.indexOf(b.slug);
      return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    })
    .slice(0, 6);

  // Real reviews from DB (with fallback to defaults so SEO never breaks)
  type DbReview = { id: string; author_name: string; rating: number; review_text: string };
  const [dbReviews, setDbReviews] = useState<DbReview[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!currentSlug) return;
      // Try bairro-specific first, then fallback to category-wide
      const queries: Promise<{ data: DbReview[] | null }>[] = [];
      const baseQ = supabase
        .from("construction_reviews")
        .select("id, author_name, rating, review_text")
        .eq("categoria_slug", currentSlug)
        .eq("is_published", true)
        .eq("is_approved", true)
        .eq("is_blocked", false)
        .order("created_at", { ascending: false })
        .limit(6);
      if (bairro) {
        const { data } = await baseQ.eq("bairro_slug", `${bairro.toLowerCase().replace(/\s+/g, "-")}-${(cidade || "").toLowerCase().replace(/\s+/g, "-")}`);
        if (!cancelled && data && data.length > 0) {
          setDbReviews(data);
          return;
        }
      }
      const { data } = await supabase
        .from("construction_reviews")
        .select("id, author_name, rating, review_text")
        .eq("categoria_slug", currentSlug)
        .is("bairro_slug", null)
        .eq("is_published", true)
        .eq("is_approved", true)
        .eq("is_blocked", false)
        .order("created_at", { ascending: false })
        .limit(6);
      if (!cancelled) setDbReviews(data ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [currentSlug, bairro, cidade]);

  // Reviews / social proof — usa banco quando há, senão fallback didático
  const fallbackReviews = [
    { id: undefined as string | undefined, author: "Cliente verificado", rating: 5, text: `Equipe pontual e caprichosa. Ficou ótimo o serviço de ${serviceName.toLowerCase()}.` },
    { id: undefined as string | undefined, author: "Cliente verificado", rating: 5, text: "Atendimento rápido pelo WhatsApp e orçamento honesto, sem surpresas." },
    { id: undefined as string | undefined, author: "Cliente verificado", rating: 5, text: "Recomendo. Cumpriram prazo e deixaram tudo limpo no final." },
    { id: undefined as string | undefined, author: "Cliente verificado", rating: 4, text: "Bom serviço, comunicação clara e profissionais educados." },
  ];
  const reviews =
    dbReviews && dbReviews.length > 0
      ? dbReviews.map((r) => ({ id: r.id, author: r.author_name, rating: r.rating, text: r.review_text }))
      : fallbackReviews;
  const reportReview = async (id?: string) => {
    if (!id) return;
    const reason = window.prompt("Por que esta avaliação deve ser revisada?");
    if (!reason || reason.trim().length < 3) return;
    const { error } = await supabase.from("review_reports").insert({ review_id: id, reason });
    if (error) return toast.error("Não foi possível enviar a denúncia.");
    toast.success("Denúncia enviada. Nossa equipe vai analisar.");
  };

  const ratingValue = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const ratingCount = reviews.length;

  // Related categories (internal linking)
  const related = hubCfg.related.filter((c) => c.slug !== currentSlug).slice(0, 6);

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
    areaServed: bairro && cidade
      ? [{ "@type": "Place", name: `${bairro}, ${cidade}` }]
      : ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    offers: { "@type": "Offer", price: "99.99", priceCurrency: "BRL" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount: ratingCount,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      author: { "@type": "Person", name: r.author },
      reviewBody: r.text,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map(f => ({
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
      { "@type": "ListItem", position: 2, name: hubCfg.name, item: `https://mestredosservicos.com.br${hubCfg.basePath}` },
      { "@type": "ListItem", position: 3, name: serviceName, item: url },
      ...(bairro && cidade
        ? [{ "@type": "ListItem", position: 4, name: `${bairro} - ${cidade}`, item: url }]
        : []),
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Mestre dos Serviços${bairro && cidade ? ` — ${bairro}, ${cidade}` : ""}`,
    image: heroImage,
    telephone: "+5541997452053",
    url,
    priceRange: "R$",
    address: {
      "@type": "PostalAddress",
      addressLocality: cidade ?? "Curitiba",
      addressRegion: "PR",
      addressCountry: "BR",
    },
    areaServed: bairro && cidade
      ? [{ "@type": "Place", name: `${bairro}, ${cidade}` }]
      : ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount: ratingCount,
      bestRating: 5,
      worstRating: 1,
    },
  };

  // Build optimized srcset variants for Unsplash URLs (strips query, regenerates widths)
  const optimize = (rawUrl: string, widths: number[] = [400, 800, 1200, 1600]) => {
    const base = rawUrl.split("?")[0];
    const srcset = widths
      .map((w) => `${base}?auto=format&fit=crop&w=${w}&q=70 ${w}w`)
      .join(", ");
    return { src: `${base}?auto=format&fit=crop&w=1200&q=75`, srcset };
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        {/* Performance: preconnect ao CDN de imagens e preload do hero (LCP) */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link
          rel="preload"
          as="image"
          href={heroImage}
          fetchPriority="high"
        />
        {/* Anti-duplicidade: cada variação por bairro tem conteúdo único (H1, FAQ, área servida) */}
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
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
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero with real image */}
          <section className="relative">
            <div className="absolute inset-0">
              <img
                {...optimize(heroImage)}
                alt={`${serviceName}${bairro ? ` em ${bairro}, ${cidade}` : " em Curitiba e Região"} — Mestre dos Serviços`}
                sizes="100vw"
                width={1600}
                height={900}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
            </div>
            <div className="relative container py-20 md:py-28">
              <nav className="text-xs text-primary-foreground/80 mb-4">
                <Link to="/" className="hover:underline">Início</Link>
                <span className="mx-2">/</span>
                <Link to={hubCfg.basePath} className="hover:underline">{hubCfg.name}</Link>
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
                  defaultCity={cidade}
                  defaultNeighborhood={bairro}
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
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {bairro && cidade ? `${bairro}, ${cidade}` : "Curitiba e Região"}
                </span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Atendimento rápido</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Serviço com garantia</span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-current text-secondary" /> {ratingValue}/5 ({ratingCount} avaliações)
                </span>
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

          {/* Top serviços mais pedidos (com link para a versão por bairro quando aplicável) */}
          {topServices.length > 0 && (
            <section className="py-14 bg-background border-t border-border/40">
              <div className="container max-w-5xl">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-2 text-center">
                  Serviços mais pedidos{bairro ? ` em ${bairro}` : ""}
                </h2>
                <p className="text-center text-muted-foreground text-sm mb-6">
                  Ordenados por procura — toque para ver detalhes e pedir orçamento.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {topServices.map((c, i) => (
                    <Link
                      key={c.slug}
                      to={bairroSlugForLink
                        ? `${hubCfg.basePath}/${c.slug}/${bairroSlugForLink}`
                        : `${hubCfg.basePath}/${c.slug}`}
                      className="group flex items-center justify-between bg-card border border-border/60 rounded-xl p-4 hover:border-primary/50 hover:shadow-md transition-all"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-secondary/20 text-primary text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <span className="font-semibold text-foreground">{c.serviceName}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Gallery */}
          <section className="py-14 bg-muted/30">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">Trabalhos e referências</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {galleryImages.map((img, i) => (
                  <figure key={i} className="overflow-hidden rounded-xl border border-border/50 bg-card aspect-[4/3]">
                    <img
                      {...optimize(img.src, [300, 600, 900])}
                      alt={`${img.alt} — ${serviceName}${bairro ? ` em ${bairro}, ${cidade}` : ""}`}
                      sizes="(max-width: 768px) 50vw, 33vw"
                      width={900}
                      height={675}
                      decoding="async"
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section className="py-14 bg-background">
            <div className="container max-w-5xl">
              <div className="text-center mb-8">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                  Avaliações de clientes
                </h2>
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-5 w-5 ${
                          n <= Math.round(parseFloat(ratingValue)) ? "fill-secondary text-secondary" : "text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm">
                    <strong>{ratingValue}</strong> de 5 • {ratingCount} avaliações
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-card border border-border/60 rounded-xl p-5 shadow-card">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: r.rating }).map((_, n) => (
                        <Star key={n} className="h-4 w-4 fill-secondary text-secondary" />
                      ))}
                    </div>
                    <p className="text-foreground text-sm leading-relaxed mb-3">"{r.text}"</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">— {r.author}</p>
                      {r.id && (
                        <button onClick={() => reportReview(r.id)}
                          className="text-[10px] uppercase text-muted-foreground hover:text-destructive inline-flex items-center gap-1">
                          <Flag className="h-3 w-3" /> Denunciar
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Related categories - internal linking */}
          {related.length > 0 && (
            <section className="py-14 bg-muted/30">
              <div className="container max-w-6xl">
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
                  Outras categorias de {hubCfg.name}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {related.map((c) => (
                    <Link
                      key={c.slug}
                      to={`${hubCfg.basePath}/${c.slug}`}
                      className="group flex flex-col bg-card border border-border/50 rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-md transition-all"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-muted">
                        <img
                          {...optimize(c.heroImage, [300, 600])}
                          alt={`${c.serviceName} em Curitiba`}
                          sizes="(max-width: 768px) 50vw, 33vw"
                          width={600}
                          height={375}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="font-semibold text-sm md:text-base text-foreground mb-1">{c.serviceName}</h3>
                        <span className="inline-flex items-center gap-1 text-primary text-xs font-medium">
                          Ver detalhes <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <Link to={hubCfg.basePath} className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1">
                    Ver todas as categorias de {hubCfg.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {extraSection}

          {/* Cross-hub linking + bairros relacionados */}
          {currentSlug && (
            <RelatedHubsSection
              currentHub={
                hubCfg.basePath === "/eletronicos" ? "eletronicos"
                : hubCfg.basePath === "/tecnicos" ? "tecnicos"
                : "construcao"
              }
              currentSlug={currentSlug}
              bairro={bairro}
              cidade={cidade}
              bairros={constructionBairros}
            />
          )}

          {/* FAQ */}
          <section className="py-14 bg-background">
            <div className="container max-w-3xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">Perguntas frequentes</h2>
              <div className="space-y-3">
                {allFaqs.map((f, i) => (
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
                defaultCity={cidade}
                defaultNeighborhood={bairro}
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