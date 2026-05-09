import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Card } from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

const ARTICLES = [
  {
    slug: "como-escolher-eletricista-curitiba",
    title: "Como escolher um eletricista confiável em Curitiba em 2026",
    excerpt:
      "Checklist completo: registro CREA, garantia escrita, orçamento por etapas, materiais com nota e como evitar gambiarras que custam caro depois.",
    keywords: "eletricista curitiba, eletricista 24 horas, eletricista confiável",
  },
  {
    slug: "desentupimento-emergencia-quando-chamar",
    title: "Desentupimento de emergência: quando chamar um profissional?",
    excerpt:
      "Sinais de entupimento na rede de esgoto, riscos de tentar resolver com produtos químicos e o que esperar de um serviço com hidrojato.",
    keywords: "desentupidora curitiba, desentupimento de pia, encanador 24h",
  },
  {
    slug: "marido-de-aluguel-o-que-faz",
    title: "Marido de aluguel: o que faz, preço médio e quando vale a pena",
    excerpt:
      "Da fixação de prateleira à troca de fechadura. Lista completa de serviços, valores médios em Curitiba e como não cair em ciladas.",
    keywords: "marido de aluguel curitiba, pequenos reparos, montador",
  },
  {
    slug: "montagem-moveis-planejados-tok-stok-mobly",
    title: "Montagem de móveis planejados (Tok&Stok, Mobly, MadeiraMadeira)",
    excerpt:
      "Tempo médio, ferramentas necessárias, dicas para não furar a parede errada e por que vale contratar um montador profissional.",
    keywords: "montagem de móveis curitiba, montador tok stok, montador mobly",
  },
  {
    slug: "manutencao-preventiva-eletrica-residencial",
    title: "Manutenção preventiva elétrica: economia e segurança em casa",
    excerpt:
      "Como uma revisão anual evita curtos, incêndios e contas de luz altas. Roteiro do que o eletricista deve checar.",
    keywords: "manutenção elétrica residencial, revisão elétrica casa",
  },
  {
    slug: "como-funciona-orcamento-pre-aprovado",
    title: "Como funciona o orçamento pré-aprovado para reparo técnico",
    excerpt:
      "Entenda a autorização inicial de R$ 300,00 para diagnóstico, prazos médios de reparo e a política de cancelamento de R$ 90,00.",
    keywords: "orçamento técnico, conserto eletrodoméstico curitiba",
  },
  {
    slug: "reparo-macbook-iphone-curitiba",
    title: "Reparo de MacBook e iPhone em Curitiba: o que avaliar antes",
    excerpt:
      "Peças originais x compatíveis, garantia, prazos, lacre técnico e logística reversa. O guia para não perder a placa-mãe do seu Mac.",
    keywords: "reparo macbook curitiba, conserto iphone curitiba",
  },
  {
    slug: "cftv-residencial-quantas-cameras",
    title: "CFTV residencial: quantas câmeras a sua casa realmente precisa?",
    excerpt:
      "Posicionamento ideal, resolução, gravação em nuvem x DVR e LGPD para câmeras voltadas à rua.",
    keywords: "instalação cftv curitiba, câmeras de segurança casa",
  },
  {
    slug: "pintura-interna-quanto-custa-2026",
    title: "Pintura interna em Curitiba: quanto custa o m² em 2026",
    excerpt:
      "Tabela atualizada por tipo de parede, demãos, mão de obra e dicas para receber o ambiente sem retoques pendentes.",
    keywords: "pintor curitiba, preço pintura m2, pintura residencial",
  },
  {
    slug: "formatacao-notebook-com-backup-seguro",
    title: "Formatação de notebook com backup seguro: passo a passo",
    excerpt:
      "Como preservar fotos, e-mails e licenças antes de formatar. Diferença entre reset, formatação e instalação limpa.",
    keywords: "formatação notebook curitiba, suporte técnico informática",
  },
];

const TODAY_ISO = "2026-05-09";
const TODAY_BR = "09 de maio de 2026";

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
      mainEntityOfPage: `https://mestredosservicos.com.br/blog#${a.slug}`,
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
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 5 min de leitura</span>
                  </div>
                  <h2 className="font-display text-xl font-bold mb-2 text-primary">{a.title}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{a.excerpt}</p>
                  <Link
                    to="/contato"
                    className="text-secondary font-semibold text-sm hover:underline"
                  >
                    Falar com um especialista →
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