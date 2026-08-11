import { Helmet } from "react-helmet-async";
import { WashingMachine } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoMaquinaLavarPinhais = () => {
  const data = equipmentData["maquina-de-lavar"];
  return (
    <>
      <Helmet>
        <title>Conserto de Máquina de Lavar Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de máquina de lavar em Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-maquina-de-lavar-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Pinhais"
        citySlug="pinhais"
        icon={WashingMachine}
        description="Assistência técnica em conserto de máquina de lavar em Pinhais. Diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default ConsertoMaquinaLavarPinhais;
