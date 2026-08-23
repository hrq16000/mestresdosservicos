import { Helmet } from "@/lib/helmet-compat";
import { Link, useParams, Navigate } from "@/lib/router-compat";
import { Clock, ChevronRight, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ARTICLES,
  getArticle,
  getArticleDates,
  getArticleCover,
  buildCoverSrc,
} from "@/data/blogArticles";

const SITE = "https://www.mestredosservicos.com.br";

// Mapeia categoria do post → páginas de serviço internas para interligar conteúdo.
const CATEGORY_LINKS: Record<string, { to: string; label: string }[]> = {
  "Elétrica": [
    { to: "/eletrica", label: "Serviços de Elétrica" },
    { to: "/locais", label: "Bairros atendidos" },
  ],
  "Hidráulica": [
    { to: "/hidraulica", label: "Serviços de Hidráulica" },
    { to: "/locais", label: "Bairros atendidos" },
  ],
  "Marido de Aluguel": [
    { to: "/marido-de-aluguel", label: "Marido de Aluguel" },
    { to: "/servicos", label: "Todos os serviços" },
  ],
  "Montagem": [
    { to: "/montagem-moveis", label: "Montagem de Móveis" },
    { to: "/marido-de-aluguel", label: "Marido de Aluguel" },
  ],
  "Assistência Técnica": [
    { to: "/eletronicos", label: "Conserto de Eletrônicos" },
    { to: "/assistencia-tecnica", label: "Assistência Técnica" },
  ],
  "Premium": [
    { to: "/assistencia-premium", label: "Assistência Premium (Apple/GPU)" },
  ],
  "CFTV": [
    { to: "/cftv", label: "Instalação de CFTV" },
  ],
  "Pintura": [{ to: "/pintura", label: "Serviços de Pintura" }],
  "Facilities": [
    { to: "/facilities", label: "Facilities B2B" },
    { to: "/facilities/manutencao-predial-curitiba", label: "Manutenção predial em Curitiba" },
    { to: "/facilities/zeladoria-predial-curitiba", label: "Zeladoria predial" },
    { to: "/facilities/condominios", label: "Facilities para condomínios" },
    { to: "/garantias", label: "Garantias 1–30 anos" },
  ],
  "Informática": [
    { to: "/informatica", label: "TI & Informática" },
    { to: "/assistencia-tecnica", label: "Assistência Técnica" },
  ],
  "Internet e Redes": [
    { to: "/informatica", label: "TI & Redes" },
    { to: "/contato", label: "Falar com consultor" },
  ],
  "Eletrônicos": [
    { to: "/eletronicos", label: "Conserto de Eletrônicos" },
    { to: "/conserto-tv-tcl-roku", label: "Conserto de TV TCL/Roku" },
  ],
};

const BlogPost = () => {
  const { slug } = useParams();
  const article = slug ? getArticle(slug) : undefined;

  if (!article) return <Navigate to="/blog" replace />;

  const url = `${SITE}/blog/${article.slug}`;
  const { published, modified } = getArticleDates(article);
  const coverRaw = getArticleCover(article);
  const cover1200 = buildCoverSrc(coverRaw, 1200, 800);
  const cover800 = buildCoverSrc(coverRaw, 800);
  // Para JSON-LD, usar URL absoluta (Discovery exige).
  const absCover = cover1200.startsWith("http")
    ? cover1200
    : `${SITE}${cover1200.startsWith("/") ? "" : "/"}${cover1200}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    inLanguage: "pt-BR",
    datePublished: published,
    dateModified: modified,
    author: [{ "@type": "Organization", name: "Mestre dos Serviços", url: SITE }],
    publisher: {
      "@type": "Organization",
      name: "Mestre dos Serviços",
      logo: { "@type": "ImageObject", url: `${SITE}/logo.jpg`, width: 600, height: 60 },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: article.category,
    image: [
      {
        "@type": "ImageObject",
        url: absCover,
        width: 1200,
        height: 800,
        caption: article.title,
        representativeOfPage: true,
      },
    ],
    thumbnailUrl: absCover,
    isAccessibleForFree: true,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const internalLinks = CATEGORY_LINKS[article.category] || [];

  return (
    <>
      <Helmet>
        <title>{article.title} | Blog Mestre dos Serviços</title>
        <meta name="description" content={article.excerpt} />
        <meta name="keywords" content={article.keywords} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={absCover} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={absCover} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="article:published_time" content={published} />
        <meta property="article:modified_time" content={modified} />
        <meta property="article:section" content={article.category} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-6 flex items-center gap-1 flex-wrap">
            <Link to="/" className="hover:text-primary">Início</Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/80 line-clamp-1">{article.title}</span>
          </nav>

          <article className="max-w-3xl mx-auto">
            <figure className="mb-8 overflow-hidden rounded-2xl border border-border/50 bg-muted aspect-[3/2]">
              <img
                src={cover1200}
                srcSet={`${cover800} 800w, ${cover1200} 1200w`}
                sizes="(max-width: 768px) 100vw, 768px"
                alt={article.title}
                width={1200}
                height={800}
                loading="eager"
                // @ts-expect-error React 18 DOM só reconhece o atributo em minúsculas
                fetchpriority="high"
                decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                className="w-full h-full object-cover"
              />
            </figure>
            <header className="mb-8">
              <span className="inline-block bg-secondary/20 text-secondary text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {article.category}
              </span>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
                {article.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">{article.excerpt}</p>
              <div className="text-xs text-muted-foreground flex items-center gap-4 flex-wrap">
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {article.readTime} de leitura</span>
                <span>Por Mestre dos Serviços</span>
              </div>
            </header>

            <div
              className="prose prose-sm md:prose-base max-w-none prose-headings:font-display prose-headings:text-primary prose-a:text-primary prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />

            {/* CTA */}
            <Card className="my-10 p-6 bg-primary text-primary-foreground text-center">
              <h2 className="font-display text-xl md:text-2xl font-bold mb-2">
                Precisa de ajuda profissional em Curitiba e região?
              </h2>
              <p className="text-primary-foreground/80 text-sm mb-4">
                Atendimento ágil via WhatsApp — informe seu serviço, problema e horário preferido. Orçamento pré-aprovado e garantia escrita.
              </p>
              <div className="flex justify-center">
                <WhatsAppCTAButton
                  defaultService={`${article.category} — ${article.title}`}
                  label="Falar com especialista no WhatsApp"
                  variant="hero"
                  size="lg"
                  noticeClassName="text-primary-foreground/70"
                />
              </div>
            </Card>

            {/* FAQ */}
            {article.faq.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-bold text-primary mb-4">Perguntas frequentes</h2>
                <Accordion type="single" collapsible>
                  {article.faq.map((f, i) => (
                    <AccordionItem key={i} value={`f-${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent>{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}

            {/* Related */}
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold text-primary mb-4">Continue lendo</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {related.map((a) => {
                  const c = getArticleCover(a);
                  return (
                    <Link
                      to={`/blog/${a.slug}`}
                      key={a.slug}
                      className="block border border-border rounded-lg overflow-hidden hover:border-primary transition-colors group"
                    >
                      <div className="aspect-[3/2] bg-muted overflow-hidden">
                        <img
                          src={buildCoverSrc(c, 600, 400)}
                          alt={a.title}
                          width={600}
                          height={400}
                          loading="lazy"
                          decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-semibold text-secondary uppercase">{a.category}</span>
                        <h3 className="font-display text-base font-bold text-primary mt-1 line-clamp-3">{a.title}</h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
              {internalLinks.length > 0 && (
                <div className="mt-8 p-5 rounded-xl border border-border bg-muted/40">
                  <h3 className="font-display text-base font-bold text-primary mb-3">
                    Veja também serviços relacionados
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {internalLinks.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        className="inline-flex items-center gap-1 text-sm bg-background border border-border px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                      >
                        {l.label} <ChevronRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-6">
                <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                  <ArrowLeft className="h-4 w-4" /> Voltar para o Blog
                </Link>
              </div>
            </section>
          </article>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default BlogPost;