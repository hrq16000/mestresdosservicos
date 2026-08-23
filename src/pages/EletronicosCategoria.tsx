import { Link, useParams } from "@/lib/router-compat";
import { electronicsCategories } from "@/data/electronicsCategories";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";
import { constructionBairros } from "@/data/constructionBairros";
import { MapPin } from "lucide-react";

const hub: HubConfig = {
  name: "Conserto de Eletrônicos",
  basePath: "/eletronicos",
  related: electronicsCategories.map((c) => ({
    slug: c.slug,
    serviceName: c.serviceName,
    heroImage: c.heroImage,
  })),
};

const EletronicosCategoria = () => {
  const { slug } = useParams<{ slug: string }>();
  const cat = electronicsCategories.find((c) => c.slug === slug);
  if (!cat) return <NotFound />;
  const cwb = constructionBairros.filter((b) => b.cidade === "Curitiba");
  const sjp = constructionBairros.filter((b) => b.cidade === "São José dos Pinhais");

  const bairrosSection = (
    <section className="py-12 bg-muted/40 border-t border-border/40">
      <div className="container max-w-5xl">
        <h2 className="font-display text-xl md:text-2xl font-bold mb-2 text-center">
          {cat.serviceName} por bairro
        </h2>
        <p className="text-center text-sm text-muted-foreground mb-6">
          Atendimento técnico em Curitiba e São José dos Pinhais
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { city: "Curitiba", list: cwb },
            { city: "São José dos Pinhais", list: sjp },
          ].map((g) => (
            <div key={g.city}>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> {g.city}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.list.map((b) => (
                  <Link
                    key={b.slug}
                    to={`/eletronicos/${cat.slug}/${b.slug}`}
                    className="text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition"
                  >
                    {b.bairro}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ConstructionPageTemplate
      title={cat.title}
      h1={cat.h1}
      subtitle={cat.subtitle}
      description={cat.description}
      slug={`/eletronicos/${cat.slug}`}
      heroImage={cat.heroImage}
      galleryImages={cat.galleryImages}
      services={cat.services}
      faqs={cat.faqs}
      serviceName={cat.serviceName}
      metaDescription={cat.metaDescription}
      currentSlug={cat.slug}
      hub={hub}
      extraSection={bairrosSection}
    />
  );
};

export default EletronicosCategoria;
