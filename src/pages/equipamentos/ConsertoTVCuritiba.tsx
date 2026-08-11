import { Helmet } from "react-helmet-async";
import { Tv } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoTVCuritiba = () => {
  const data = equipmentData.tv;
  return (
    <>
      <Helmet>
        <title>Conserto de TV Curitiba | LED, LCD, Smart TV | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de TV em Curitiba. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-tv-curitiba" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Curitiba"
        citySlug="curitiba"
        icon={Tv}
        description="Assistência técnica em conserto de TV LED, LCD e Smart TV em Curitiba. Atendemos todos os bairros."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default ConsertoTVCuritiba;
