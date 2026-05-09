import { useParams } from "react-router-dom";
import { electronicsCategories } from "@/data/electronicsCategories";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";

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
    />
  );
};

export default EletronicosCategoria;
