import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubFAQSection from "@/components/HubFAQSection";
import { HUB_FAQS } from "@/data/hubFaqs";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { electronicsCategories } from "@/data/electronicsCategories";
import { ArrowRight, Cpu } from "lucide-react";

const Eletronicos = () => {
  const url = "https://www.mestredosservicos.com.br/eletronicos";

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Conserto de Eletrônicos em Curitiba",
    itemListElement: electronicsCategories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://www.mestredosservicos.com.br/eletronicos/${c.slug}`,
      name: c.serviceName,
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br" },
      { "@type": "ListItem", position: 2, name: "Conserto de Eletrônicos", item: url },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Conserto de Eletrônicos em Curitiba | Celular, Notebook, TV e Mais</title>
        <meta
          name="description"
          content="Assistência técnica em Curitiba para celular, notebook, TV, tablet, console, monitor, impressora e placa de vídeo. Diagnóstico rápido e garantia."
        />
        <link rel="canonical" href={url} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:title" content="Conserto de Eletrônicos em Curitiba | Mestre dos Serviços" />
        <meta property="og:description" content="Celular, notebook, TV, tablet, console, monitor, impressora e GPU em Curitiba e Região." />
        <meta property="og:image" content={electronicsCategories[0].heroImage} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          <section className="bg-hero py-16 md:py-20">
            <div className="container max-w-4xl text-center">
              <div className="w-16 h-16 mx-auto mb-5 bg-secondary/20 rounded-2xl flex items-center justify-center">
                <Cpu className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Conserto de Eletrônicos em Curitiba e Região
              </h1>
              <p className="text-primary-foreground/85 text-lg mb-6">
                Celular, notebook, TV, tablet, console, monitor, impressora e placa de vídeo —
                diagnóstico técnico, peças de qualidade e garantia escrita.
              </p>
              <WhatsAppCTAButton
                defaultService="Conserto de Eletrônicos"
                label="Falar com técnico no WhatsApp"
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/80"
              />
            </div>
          </section>

          <section className="py-14 bg-background">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
                Categorias de Conserto
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {electronicsCategories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/eletronicos/${c.slug}`}
                    className="group rounded-2xl overflow-hidden border border-border/60 bg-card shadow-card hover:shadow-lg transition-all"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={c.heroImage}
                        alt={c.serviceName}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-bold text-lg mb-1">{c.serviceName}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{c.subtitle}</p>
                      <span className="inline-flex items-center gap-1 mt-3 text-primary text-sm font-medium">
                        Ver detalhes <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
                <HubFAQSection faqs={HUB_FAQS.eletronicos} subtitle="Reparo de eletrônicos em bancada em Curitiba e região." />
</main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Eletronicos;
