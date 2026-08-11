import { Helmet } from "react-helmet-async";
import { Flame } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";

const ConsertoFogao = () => {
  const data = equipmentData.fogao;
  return (
    <>
      <Helmet>
        <title>Conserto de Fogão Curitiba | Cooktop e Forno | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de fogão e cooktop em Curitiba e região. Brastemp, Consul, Electrolux, Atlas. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-fogao" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={Flame}
        description="Assistência técnica especializada em conserto de fogão e cooktop de todas as marcas. Diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoFogao;
