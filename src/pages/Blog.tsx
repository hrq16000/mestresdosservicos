import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";
import { ARTICLES, TODAY_BR, TODAY_ISO } from "@/data/blogArticles";

const Blog = () => {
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

  return (
    <>
      <Helmet>
        <title>Blog | Guias e Dicas de Serviços Técnicos em Curitiba — Mestre dos Serviços</title>
        <meta
          name="description"
          content="Artigos atualizados sobre eletricista, encanador, marido de aluguel, montagem de móveis, CFTV, informática e reparos em Curitiba e região metropolitana."
        />
        <meta name="keywords" content="blog serviços curitiba, dicas eletricista, encanador, marido de aluguel, reparo eletrodomésticos, manutenção residencial" />
        <link rel="canonical" href="https://mestredosservicos.com.br/blog" />
        <meta property="article:published_time" content={TODAY_ISO} />
        <meta property="article:modified_time" content={TODAY_ISO} />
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
            <p className="text-xs text-muted-foreground mt-3 flex items-center justify-center gap-2">
              <Calendar className="h-3.5 w-3.5" /> Atualizado em {TODAY_BR}
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {ARTICLES.map((a) => (
              <Card key={a.slug} id={a.slug} className="p-6 hover:shadow-lg transition-shadow">
                <article>
                  <div className="text-xs text-muted-foreground flex items-center gap-3 mb-2">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {TODAY_BR}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {a.readTime} de leitura</span>
                  </div>
                  <h2 className="font-display text-xl font-bold mb-2 text-primary">
                    <Link to={`/blog/${a.slug}`} className="hover:underline">{a.title}</Link>
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">{a.excerpt}</p>
                  <Link
                    to={`/blog/${a.slug}`}
                    className="text-secondary font-semibold text-sm hover:underline"
                  >
                    Ler artigo completo →
                  </Link>
                </article>
              </Card>
            ))}
          </div>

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