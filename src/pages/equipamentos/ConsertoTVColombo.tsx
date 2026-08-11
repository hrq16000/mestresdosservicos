import { Helmet } from "react-helmet-async";
import { Tv } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoTVColombo = () => {
  const data = equipmentData.tv;
  return (
    <>
      <Helmet>
        <title>Conserto de TV Colombo | LED, LCD, Smart TV | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de TV em Colombo. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-tv-colombo" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Colombo"
        citySlug="colombo"
        icon={Tv}
        description="Assistência técnica em conserto de TV LED, LCD e Smart TV em Colombo."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default ConsertoTVColombo;
