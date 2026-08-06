import { Helmet } from "react-helmet-async";
import { WashingMachine } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoMaquinaLavarColombo = () => {
  const data = equipmentData["maquina-de-lavar"];
  return (
    <>
      <Helmet>
        <title>Conserto de Máquina de Lavar Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de máquina de lavar em Colombo. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-maquina-de-lavar-colombo" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Colombo"
        citySlug="colombo"
        icon={WashingMachine}
        description="Assistência técnica em conserto de máquina de lavar em Colombo. Diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default ConsertoMaquinaLavarColombo;
