import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";
import {
  ARTICLES,
  TODAY_ISO,
  getArticleCover,
  buildCoverSrc,
} from "@/data/blogArticles";

const PAGE_SIZE = 9;

const Blog = () => {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, parseInt(params.get("page") || "1", 10) || 1);
  const totalPages = Math.max(1, Math.ceil(ARTICLES.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageArticles = ARTICLES.slice(start, start + PAGE_SIZE);

  const goPage = (p: number) => {
    const next = new URLSearchParams(params);
    if (p <= 1) next.delete("page");
    else next.set("page", String(p));
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog Mestre dos Serviços",
    url: "https://mestredosservicos.com.br/blog",
    description:
      "Guias práticos sobre serviços técnicos, reparos, mão de obra e manutenção residencial em Curitiba e região.",
    blogPost: ARTICLES.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      keywords: a.keywords,
      datePublished: TODAY_ISO,
      dateModified: TODAY_ISO,
      image: buildCoverSrc(getArticleCover(a), 1200, 800),
      author: { "@type": "Organization", name: "Mestre dos Serviços" },
      publisher: {
        "@type": "Organization",
        name: "Mestre dos Serviços",
        logo: { "@type": "ImageObject", url: "https://mestredosservicos.com.br/logo.jpg" },
      },
      mainEntityOfPage: `https://mestredosservicos.com.br/blog/${a.slug}`,
      url: `https://mestredosservicos.com.br/blog/${a.slug}`,
    })),
  };

  const canonical =
    safePage === 1
      ? "https://mestredosservicos.com.br/blog"
      : `https://mestredosservicos.com.br/blog?page=${safePage}`;

  return (
    <>
      <Helmet>
        <title>
          {safePage === 1
            ? "Blog | Guias e Dicas de Serviços Técnicos em Curitiba — Mestre dos Serviços"
            : `Blog — Página ${safePage} | Mestre dos Serviços`}
        </title>
        <meta
          name="description"
          content="Artigos atualizados sobre eletricista, encanador, marido de aluguel, montagem de móveis, CFTV, informática e reparos em Curitiba e região metropolitana."
        />
        <meta name="keywords" content="blog serviços curitiba, dicas eletricista, encanador, marido de aluguel, reparo eletrodomésticos, manutenção residencial" />
        <link rel="canonical" href={canonical} />
        {safePage > 1 && (
          <link
            rel="prev"
            href={
              safePage - 1 === 1
                ? "https://mestredosservicos.com.br/blog"
                : `https://mestredosservicos.com.br/blog?page=${safePage - 1}`
            }
          />
        )}
        {safePage < totalPages && (
          <link
            rel="next"
            href={`https://mestredosservicos.com.br/blog?page=${safePage + 1}`}
          />
        )}
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-12">
          <header className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              Blog Mestre dos Serviços
            </h1>
            <p className="text-lg text-muted-foreground">
              Guias práticos, comparativos de preço e dicas profissionais para escolher bem o
              serviço técnico certo em Curitiba e região metropolitana.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pageArticles.map((a) => {
              const cover = getArticleCover(a);
              return (
                <Card
                  key={a.slug}
                  id={a.slug}
                  className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                >
                  <Link to={`/blog/${a.slug}`} className="block aspect-[3/2] bg-muted overflow-hidden">
                    <img
                      src={buildCoverSrc(cover, 800, 533)}
                      alt={a.title}
                      width={800}
                      height={533}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <article className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-muted-foreground flex items-center gap-3 mb-2">
                      <span className="inline-block bg-secondary/15 text-secondary font-semibold px-2 py-0.5 rounded">
                        {a.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {a.readTime} de leitura
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold mb-2 text-primary">
                      <Link to={`/blog/${a.slug}`} className="hover:underline">
                        {a.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4 flex-1">{a.excerpt}</p>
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

          {totalPages > 1 && (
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
              Por que confiar no Mestre dos Serviços?
            </h2>
            <p className="text-muted-foreground">
              Atendemos Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo
              Largo com profissionais verificados, garantia escrita, orçamento pré-aprovado e
              atendimento ágil via WhatsApp. Mais de 500 clientes avaliam nosso serviço com
              média 4.9 de 5 estrelas.
            </p>
          </section>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Blog;