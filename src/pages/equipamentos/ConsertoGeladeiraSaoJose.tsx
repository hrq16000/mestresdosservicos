import { Helmet } from "react-helmet-async";
import { Refrigerator } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoGeladeiraSaoJose = () => {
  const data = equipmentData.geladeira;
  return (
    <>
      <Helmet>
        <title>Conserto de Geladeira São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de geladeira em São José dos Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-geladeira-sao-jose-dos-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Refrigerator}
        description="Assistência técnica em conserto de geladeira em São José dos Pinhais. Diagnóstico preciso e garantia no serviço."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default ConsertoGeladeiraSaoJose;
