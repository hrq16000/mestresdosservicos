import { Helmet } from "react-helmet-async";
import { Tv } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoTVPinhais = () => {
  const data = equipmentData.tv;
  return (
    <>
      <Helmet>
        <title>Conserto de TV Pinhais | LED, LCD, Smart TV | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de TV em Pinhais. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-tv-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Pinhais"
        citySlug="pinhais"
        icon={Tv}
        description="Assistência técnica em conserto de TV LED, LCD e Smart TV em Pinhais."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default ConsertoTVPinhais;
