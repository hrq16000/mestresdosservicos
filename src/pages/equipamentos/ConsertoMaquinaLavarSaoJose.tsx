import { Helmet } from "react-helmet-async";
import { WashingMachine } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoMaquinaLavarSaoJose = () => {
  const data = equipmentData["maquina-de-lavar"];
  return (
    <>
      <Helmet>
        <title>Conserto de Máquina de Lavar São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de máquina de lavar em São José dos Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-maquina-de-lavar-sao-jose-dos-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={WashingMachine}
        description="Assistência técnica em conserto de máquina de lavar em São José dos Pinhais. Diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default ConsertoMaquinaLavarSaoJose;
