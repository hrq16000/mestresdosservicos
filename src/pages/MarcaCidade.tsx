import { useParams } from "@/lib/router-compat";
import NotFound from "./NotFound";
import BrandCityPageTemplate from "@/components/BrandCityPageTemplate";
import { findBrandCity } from "@/data/brandCityCatalog";

const MarcaCidade = () => {
  const { slug = "" } = useParams();
  const entry = findBrandCity(slug);
  if (!entry) return <NotFound />;
  return <BrandCityPageTemplate {...entry} />;
};

export default MarcaCidade;
