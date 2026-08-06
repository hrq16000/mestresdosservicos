import { Helmet } from "react-helmet-async";
import { Tv } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoTVSaoJose = () => {
  const data = equipmentData.tv;
  return (
    <>
      <Helmet>
        <title>Conserto de TV São José dos Pinhais | LED, LCD, Smart TV | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de TV em São José dos Pinhais. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-tv-sao-jose-dos-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Tv}
        description="Assistência técnica em conserto de TV LED, LCD e Smart TV em São José dos Pinhais."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default ConsertoTVSaoJose;
