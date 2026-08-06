import { Helmet } from "react-helmet-async";
import { AirVent } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoArCondicionadoSaoJose = () => {
  const data = equipmentData["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Conserto de Ar-Condicionado São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ar-condicionado em São José dos Pinhais. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ar-condicionado-sao-jose-dos-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={AirVent}
        description="Assistência técnica em conserto de ar-condicionado em São José dos Pinhais. Split, janela e inverter."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default ConsertoArCondicionadoSaoJose;
