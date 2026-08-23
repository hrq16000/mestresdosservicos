import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HubFAQSection from "@/components/HubFAQSection";
import { HUB_FAQS } from "@/data/hubFaqs";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { constructionCategories } from "@/data/constructionCategories";
import { ArrowRight, HardHat } from "lucide-react";

const Construcao = () => {
  const url = "https://www.mestredosservicos.com.br/construcao";

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Categorias de Construção",
    itemListElement: constructionCategories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://www.mestredosservicos.com.br/construcao/${c.slug}`,
      name: c.serviceName,
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br" },
      { "@type": "ListItem", position: 2, name: "Construção", item: url },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Construção em Curitiba | Pedreiro, Reformas, Telhado e Mais</title>
        <meta
          name="description"
          content="Serviços de construção em Curitiba e Região: pedreiro, drywall, telhado, reformas, pisos, impermeabilização, pintura de obra, muros e cercamento."
        />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="Construção em Curitiba | Mestre dos Serviços" />
        <meta property="og:description" content="Pedreiro, reformas, telhado, drywall, pisos, impermeabilização, pintura e muros em Curitiba e Região." />
        <meta property="og:image" content={constructionCategories[0].heroImage} />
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
                <HardHat className="h-8 w-8 text-secondary" />
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Construção em Curitiba e Região
              </h1>
              <p className="text-primary-foreground/85 text-lg mb-6">
                Pedreiro, reformas, telhado, drywall, pisos, impermeabilização, pintura de obra, muros e cercamento — uma equipe só, do início ao acabamento.
              </p>
              <WhatsAppCTAButton
                defaultService="Construção"
                label="Pedir orçamento de obra"
                variant="hero"
                size="lg"
                noticeClassName="text-primary-foreground/80"
              />
            </div>
          </section>

          <section className="py-14 bg-background">
            <div className="container max-w-6xl">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8 text-center">
                Categorias de Construção
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {constructionCategories.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/construcao/${c.slug}`}
                    className="group rounded-2xl overflow-hidden border border-border/60 bg-card shadow-card hover:shadow-lg transition-all"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={c.heroImage}
                        alt={c.serviceName}
                        loading="lazy"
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
                <HubFAQSection faqs={HUB_FAQS.construcao} subtitle="Obras, reformas e serviços de construção com etapa medida." />
</main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
};

export default Construcao;