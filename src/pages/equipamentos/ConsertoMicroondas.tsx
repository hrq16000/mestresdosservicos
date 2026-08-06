import { Helmet } from "react-helmet-async";
import { Microwave } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";

const ConsertoMicroondas = () => {
  const data = equipmentData["micro-ondas"];
  return (
    <>
      <Helmet>
        <title>Conserto de Micro-ondas Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de micro-ondas em Curitiba e região. Todas as marcas: Electrolux, Brastemp, Consul, LG, Samsung. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-micro-ondas" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={Microwave}
        description="Assistência técnica especializada em conserto de micro-ondas de todas as marcas. Diagnóstico preciso, peças originais e garantia."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoMicroondas;
