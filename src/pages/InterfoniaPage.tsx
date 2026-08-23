import { useParams } from "@/lib/router-compat";
import NotFound from "./NotFound";
import SiloLocalTemplate from "@/components/SiloLocalTemplate";
import { SILOS, SILO_CITIES } from "@/data/silosLocais";

const InterfoniaPage = () => {
  const { citySlug } = useParams();
  const silo = SILOS.interfonia;
  if (!citySlug) return <SiloLocalTemplate silo={silo} />;
  const c = SILO_CITIES.find((x) => x.citySlug === citySlug);
  if (!c) return <NotFound />;
  return <SiloLocalTemplate silo={silo} city={c.city} citySlug={c.citySlug} />;
};

export default InterfoniaPage;
