import { Helmet } from "react-helmet-async";
import { Drill } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";

const ConsertoFerramentas = () => {
  const data = equipmentData.ferramentas;
  return (
    <>
      <Helmet>
        <title>Conserto de Ferramentas Elétricas Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ferramentas elétricas em Curitiba. Furadeira, serra, lixadeira, parafusadeira. Bosch, Makita, DeWalt. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ferramentas" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={Drill}
        description="Assistência técnica especializada em conserto de ferramentas elétricas: furadeira, serra, lixadeira, parafusadeira e mais."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoFerramentas;
