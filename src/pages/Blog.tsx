import { useEffect, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams, useSearchParams, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FacilitiesNav from "@/components/FacilitiesNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Search as SearchIcon,
  Tag,
} from "lucide-react";
import {
  ARTICLES,
  TODAY_ISO,
  getArticleCover,
  buildCoverSrc,
  getCategories,
  getCategoryByName,
  categorySlug,
} from "@/data/blogArticles";
import { trackBlogSearch, trackBlogFilter } from "@/lib/track";

const PAGE_SIZE = 9;
const SITE = "https://www.mestredosservicos.com.br";

const CITY_NAMES: Record<string, string> = {
  "curitiba": "Curitiba",
  "sao-jose-dos-pinhais": "São José dos Pinhais",
  "pinhais": "Pinhais",
  "colombo": "Colombo",
  "araucaria": "Araucária",
  "campo-largo": "Campo Largo",
  "piraquara": "Piraquara",
};

const Blog = () => {
  const { categorySlug: catSlug, cidadeSlug } = useParams();
  const cityName = cidadeSlug ? CITY_NAMES[cidadeSlug] : null;
  const [params, setParams] = useSearchParams();

  const categories = getCategories();
  const activeCategory = catSlug ? getCategoryByName(catSlug) : null;

  // 404 if a category is in the URL but doesn't exist.
  if (catSlug && !activeCategory) return <Navigate to="/blog" replace />;
  // 404 if cidade param exists but is invalid
  if (cidadeSlug && !cityName) return <Navigate to={`/blog/categoria/${catSlug}`} replace />;

  const q = (params.get("q") || "").trim();
  const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);

  const filtered = useMemo(() => {
    const ql = q.toLowerCase();
    return ARTICLES.filter((a) => {
      if (activeCategory && a.category !== activeCategory) return false;
      if (!ql) return true;
      return (
        a.title.toLowerCase().includes(ql) ||
        a.excerpt.toLowerCase().includes(ql) ||
        a.keywords.toLowerCase().includes(ql) ||
        a.category.toLowerCase().includes(ql)
      );
    });
  }, [q, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageArticles = filtered.slice(start, start + PAGE_SIZE);

  // Portal layout: na home do blog (sem busca/categoria/página), destacamos
  // featured + secundárias + trilhos por categoria. Em busca/paginação,
  // mantém a grade simples para preservar UX de filtros.
  const isPortalView = !q && !activeCategory && safePage === 1;
  const featured = isPortalView ? filtered[0] : null;
  const secondaries = isPortalView ? filtered.slice(1, 5) : [];
  const restByCategory = useMemo(() => {
    if (!isPortalView) return [] as { name: string; slug: string; items: typeof ARTICLES }[];
    const used = new Set([featured?.slug, ...secondaries.map((s) => s.slug)].filter(Boolean));
    const remaining = ARTICLES.filter((a) => !used.has(a.slug));
    const groups: Record<string, typeof ARTICLES> = {};
    for (const a of remaining) (groups[a.category] ||= []).push(a);
    return Object.entries(groups)
      .map(([name, items]) => ({ name, slug: categorySlug(name), items: items.slice(0, 4) }))
      .sort((a, b) => b.items.length - a.items.length);
  }, [isPortalView, featured, secondaries]);

  useEffect(() => {
    if (q) trackBlogSearch(q, filtered.length);
  }, [q, filtered.length]);

  useEffect(() => {
    if (activeCategory) trackBlogFilter(activeCategory);
  }, [activeCategory]);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    if (key !== "page") next.delete("page");
    setParams(next);
  };

  const goPage = (p: number) => {
    setParam("page", p <= 1 ? null : String(p));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const baseUrl = activeCategory && cidadeSlug
    ? `${SITE}/blog/categoria/${catSlug}/${cidadeSlug}`
    : activeCategory
    ? `${SITE}/blog/categoria/${catSlug}`
    : `${SITE}/blog`;
  const canonical = safePage === 1 ? baseUrl : `${baseUrl}?page=${safePage}`;

  const heading = activeCategory && cityName
    ? `${activeCategory} em ${cityName} — Blog`
    : activeCategory
    ? `Blog — ${activeCategory}`
    : "Blog Mestre dos Serviços";
  const subheading = activeCategory && cityName
    ? `Guias, dicas e profissionais de ${activeCategory.toLowerCase()} em ${cityName}. Atendimento Mestre dos Serviços via WhatsApp (41) 99745-2053.`
    : activeCategory
    ? `Guias, dicas e tutoriais sobre ${activeCategory.toLowerCase()} em Curitiba e região.`
    : "Guias práticos, comparativos de preço e dicas profissionais para escolher bem o serviço técnico certo em Curitiba e região.";

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: heading,
    url: baseUrl,
    description: subheading,
    blogPost: filtered.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      keywords: a.keywords,
      image: buildCoverSrc(getArticleCover(a), 1200, 800),
      datePublished: TODAY_ISO,
      dateModified: TODAY_ISO,
      author: { "@type": "Organization", name: "Mestre dos Serviços" },
      mainEntityOfPage: `${SITE}/blog/${a.slug}`,
      url: `${SITE}/blog/${a.slug}`,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      ...(activeCategory
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: activeCategory,
              item: baseUrl,
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <Helmet>
        <title>
          {activeCategory
            ? `${activeCategory} — Blog Mestre dos Serviços`
            : safePage === 1
              ? "Blog | Guias e Dicas de Serviços Técnicos em Curitiba — Mestre dos Serviços"
              : `Blog — Página ${safePage} | Mestre dos Serviços`}
        </title>
        <meta name="description" content={subheading} />
        <link rel="canonical" href={canonical} />
        {safePage > 1 && (
          <link
            rel="prev"
            href={safePage - 1 === 1 ? baseUrl : `${baseUrl}?page=${safePage - 1}`}
          />
        )}
        {safePage < totalPages && (
          <link rel="next" href={`${baseUrl}?page=${safePage + 1}`} />
        )}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Blog Mestre dos Serviços"
          href={`${SITE}/rss.xml`}
        />
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 container py-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-muted-foreground mb-6 flex items-center gap-1 flex-wrap"
          >
            <Link to="/" className="hover:text-primary">
              Início
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
            {activeCategory && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground/80">{activeCategory}</span>
              </>
            )}
          </nav>

          <header className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              {heading}
            </h1>
            <p className="text-lg text-muted-foreground">{subheading}</p>
          </header>

          {/* Search + categories */}
          <div className="max-w-4xl mx-auto mb-8 space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setParam("q", String(fd.get("q") || "") || null);
              }}
              className="relative"
              role="search"
            >
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q}
                placeholder="Buscar por título, categoria ou serviço..."
                className="pl-9 pr-24"
                aria-label="Buscar artigos"
                maxLength={80}
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                Buscar
              </Button>
            </form>

            <div className="flex flex-wrap gap-2 items-center justify-center">
              <Link
                to="/blog"
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                  !activeCategory
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:border-primary"
                }`}
              >
                Todas ({ARTICLES.length})
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/blog/categoria/${c.slug}`}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1 ${
                    activeCategory === c.name
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:border-primary"
                  }`}
                >
                  <Tag className="h-3 w-3" /> {c.name} ({c.count})
                </Link>
              ))}
            </div>
          </div>

          {q && (
            <p className="text-sm text-muted-foreground text-center mb-6">
              {filtered.length} resultado{filtered.length !== 1 && "s"} para
              <strong className="text-foreground"> "{q}"</strong>
              {" — "}
              <button
                type="button"
                onClick={() => setParam("q", null)}
                className="underline hover:text-primary"
              >
                limpar
              </button>
            </p>
          )}

          {isPortalView && featured ? (
            <>
              {/* Hero featured + 4 secundárias */}
              <section className="max-w-6xl mx-auto mb-12 grid lg:grid-cols-3 gap-6">
                <Link
                  to={`/blog/${featured.slug}`}
                  className="lg:col-span-2 group relative overflow-hidden rounded-2xl border border-border/50 bg-card aspect-[16/10]"
                >
                  <img
                    src={buildCoverSrc(getArticleCover(featured), 1280, 800)}
                    alt={featured.title}
                    width={1280}
                    height={800}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                    <span className="inline-block bg-secondary text-secondary-foreground text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                      {featured.category} · Destaque
                    </span>
                    <h2 className="font-display text-2xl md:text-4xl font-bold mt-3 leading-tight drop-shadow">
                      {featured.title}
                    </h2>
                    <p className="hidden md:block text-white/85 mt-2 text-sm md:text-base line-clamp-2 max-w-2xl">
                      {featured.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs md:text-sm font-semibold">
                      <Clock className="h-3.5 w-3.5" /> {featured.readTime} de leitura
                    </span>
                  </div>
                </Link>

                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                  {secondaries.map((a) => (
                    <Link
                      key={a.slug}
                      to={`/blog/${a.slug}`}
                      className="group flex flex-col lg:flex-row gap-3 bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary transition-colors"
                    >
                      <div className="aspect-[16/10] lg:aspect-auto lg:w-32 lg:flex-shrink-0 bg-muted overflow-hidden">
                        <img
                          src={buildCoverSrc(getArticleCover(a), 320, 200)}
                          alt={a.title}
                          width={320}
                          height={200}
                          loading="lazy"
                          decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3 lg:py-2 lg:pr-3 lg:pl-0 flex-1">
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-wide">
                          {a.category}
                        </span>
                        <h3 className="font-display text-sm font-bold text-primary mt-1 line-clamp-3 leading-snug">
                          {a.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Trilhos por categoria — visual de portal */}
              {restByCategory.map((g) => (
                <section key={g.slug} className="max-w-6xl mx-auto mb-12">
                  <header className="flex items-end justify-between mb-4 border-b border-border/60 pb-2">
                    <h2 className="font-display text-xl md:text-2xl font-bold text-primary flex items-center gap-2">
                      <span className="inline-block w-1.5 h-6 bg-secondary rounded-sm" />
                      {g.name}
                    </h2>
                    <Link
                      to={`/blog/categoria/${g.slug}`}
                      className="text-xs font-semibold text-secondary hover:underline"
                    >
                      Ver todas →
                    </Link>
                  </header>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {g.items.map((a) => (
                      <Link
                        key={a.slug}
                        to={`/blog/${a.slug}`}
                        className="group flex flex-col bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary hover:shadow-md transition-all"
                      >
                        <div className="aspect-[16/10] bg-muted overflow-hidden">
                          <img
                            src={buildCoverSrc(getArticleCover(a), 480, 300)}
                            alt={a.title}
                            width={480}
                            height={300}
                            loading="lazy"
                            decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-3 flex-1 flex flex-col">
                          <span className="text-[10px] font-bold text-secondary uppercase tracking-wide">
                            {a.category}
                          </span>
                          <h3 className="font-display text-sm font-bold text-primary mt-1 line-clamp-3 leading-snug flex-1">
                            {a.title}
                          </h3>
                          <span className="text-[11px] text-muted-foreground mt-2 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {a.readTime}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </>
          ) : pageArticles.length === 0 ? (
            <div className="max-w-xl mx-auto text-center py-12">
              <p className="text-muted-foreground mb-4">
                Nenhum artigo encontrado para esta busca.
              </p>
              <Link to="/blog">
                <Button variant="outline">Ver todos os artigos</Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {pageArticles.map((a) => {
                const cover = getArticleCover(a);
                return (
                  <Card
                    key={a.slug}
                    id={a.slug}
                    className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                  >
                    <Link
                      to={`/blog/${a.slug}`}
                      className="block aspect-[3/2] bg-muted overflow-hidden"
                    >
                      <img
                        src={buildCoverSrc(cover, 800, 533)}
                        alt={a.title}
                        width={800}
                        height={533}
                        loading="lazy"
                        decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/blog/placeholder.svg"; (e.currentTarget as HTMLImageElement).onerror = null; }}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <article className="p-6 flex-1 flex flex-col">
                      <div className="text-xs text-muted-foreground flex items-center gap-3 mb-2 flex-wrap">
                        <Link
                          to={`/blog/categoria/${categorySlug(a.category)}`}
                          className="inline-block bg-secondary/15 text-secondary font-semibold px-2 py-0.5 rounded hover:bg-secondary/25 transition-colors"
                        >
                          {a.category}
                        </Link>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {a.readTime} de leitura
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold mb-2 text-primary">
                        <Link to={`/blog/${a.slug}`} className="hover:underline">
                          {a.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4 flex-1">
                        {a.excerpt}
                      </p>
                      <Link
                        to={`/blog/${a.slug}`}
                        className="text-secondary font-semibold text-sm hover:underline mt-auto"
                      >
                        Ler artigo completo →
                      </Link>
                    </article>
                  </Card>
                );
              })}
            </div>
          )}

          {!isPortalView && totalPages > 1 && (
            <nav
              aria-label="Paginação do blog"
              className="max-w-6xl mx-auto mt-10 flex items-center justify-center gap-2 flex-wrap"
            >
              <Button
                variant="outline"
                size="sm"
                onClick={() => goPage(safePage - 1)}
                disabled={safePage <= 1}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" /> Anterior
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  variant={p === safePage ? "default" : "outline"}
                  size="sm"
                  onClick={() => goPage(p)}
                  aria-current={p === safePage ? "page" : undefined}
                  className="min-w-[2.25rem]"
                >
                  {p}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => goPage(safePage + 1)}
                disabled={safePage >= totalPages}
                className="gap-1"
              >
                Próxima <ChevronRight className="h-4 w-4" />
              </Button>
            </nav>
          )}

          <section className="max-w-3xl mx-auto mt-16 prose prose-sm">
            <h2 className="font-display text-2xl font-bold text-primary mb-4">
              Guias empresariais
            </h2>
            <ul className="text-muted-foreground mb-10">
              <li>
                <Link to="/guias/organizacao-de-ti-para-pequenos-escritorios" className="text-secondary font-semibold hover:underline">
                  Como organizar a informática de um pequeno escritório
                </Link>{" "}
                — inventário, rede, backup, acessos e o que registrar antes de pedir suporte.
              </li>
              <li>
                <Link to="/guias/como-escolher-uma-workstation" className="text-secondary font-semibold hover:underline">
                  Como escolher uma workstation profissional
                </Link>{" "}
                — levantamento de requisitos, critérios por componente e limites de avaliação.
              </li>
            </ul>
            <h2 className="font-display text-2xl font-bold text-primary mb-4">
              Por que confiar no Mestre dos Serviços?
            </h2>
            <p className="text-muted-foreground">
              Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo
              com profissionais verificados, garantia escrita, orçamento pré-aprovado e
              atendimento ágil via WhatsApp.
            </p>
          </section>
        </main>
        <FacilitiesNav currentPath="/blog" />
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Blog;
