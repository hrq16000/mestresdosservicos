import { Helmet } from "react-helmet-async";
import { Refrigerator } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoGeladeiraColombo = () => {
  const data = equipmentData.geladeira;
  return (
    <>
      <Helmet>
        <title>Conserto de Geladeira Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de geladeira em Colombo. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-geladeira-colombo" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Colombo"
        citySlug="colombo"
        icon={Refrigerator}
        description="Assistência técnica em conserto de geladeira em Colombo. Diagnóstico preciso e garantia no serviço."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default ConsertoGeladeiraColombo;
