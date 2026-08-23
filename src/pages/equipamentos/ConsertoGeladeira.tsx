import { Helmet } from "@/lib/helmet-compat";
import { Refrigerator } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";

const ConsertoGeladeira = () => {
  const data = equipmentData.geladeira;
  return (
    <>
      <Helmet>
        <title>Conserto de Geladeira Curitiba e Região | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de geladeira em Curitiba e região. Todas as marcas: Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-geladeira" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={Refrigerator}
        description="Assistência técnica especializada em conserto de geladeira de todas as marcas. Diagnóstico preciso, peças originais e garantia no serviço."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoGeladeira;
