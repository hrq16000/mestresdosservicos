import { Helmet } from "react-helmet-async";
import { WashingMachine } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoMaquinaLavarCuritiba = () => {
  const data = equipmentData["maquina-de-lavar"];
  return (
    <>
      <Helmet>
        <title>Conserto de Máquina de Lavar Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de máquina de lavar em Curitiba. Brastemp, Consul, Electrolux, Samsung, LG. Todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-maquina-de-lavar-curitiba" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Curitiba"
        citySlug="curitiba"
        icon={WashingMachine}
        description="Assistência técnica em conserto de máquina de lavar em Curitiba. Atendemos todos os bairros com diagnóstico preciso."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default ConsertoMaquinaLavarCuritiba;
