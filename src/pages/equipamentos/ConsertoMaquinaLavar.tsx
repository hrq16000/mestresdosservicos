import { Helmet } from "react-helmet-async";
import { WashingMachine } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";

const ConsertoMaquinaLavar = () => {
  const data = equipmentData["maquina-de-lavar"];
  return (
    <>
      <Helmet>
        <title>Conserto de Máquina de Lavar Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de máquina de lavar em Curitiba e região. Todas as marcas: Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-maquina-de-lavar" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={WashingMachine}
        description="Assistência técnica especializada em conserto de máquina de lavar de todas as marcas. Diagnóstico preciso, peças originais e garantia."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoMaquinaLavar;
