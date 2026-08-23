import { useParams } from "@/lib/router-compat";
import { constructionCategories } from "@/data/constructionCategories";
import ConstructionPageTemplate from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";

const ConstrucaoCategoria = () => {
  const { slug } = useParams<{ slug: string }>();
  const cat = constructionCategories.find((c) => c.slug === slug);
  if (!cat) return <NotFound />;
  return (
    <ConstructionPageTemplate
      title={cat.title}
      h1={cat.h1}
      subtitle={cat.subtitle}
      description={cat.description}
      slug={`/construcao/${cat.slug}`}
      heroImage={cat.heroImage}
      galleryImages={cat.galleryImages}
      services={cat.services}
      faqs={cat.faqs}
      serviceName={cat.serviceName}
      metaDescription={cat.metaDescription}
    />
  );
};

export default ConstrucaoCategoria;