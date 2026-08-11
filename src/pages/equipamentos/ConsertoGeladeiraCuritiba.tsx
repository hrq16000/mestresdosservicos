import { Helmet } from "react-helmet-async";
import { Refrigerator } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoGeladeiraCuritiba = () => {
  const data = equipmentData.geladeira;
  return (
    <>
      <Helmet>
        <title>Conserto de Geladeira Curitiba | Assistência Técnica | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de geladeira em Curitiba. Brastemp, Consul, Electrolux, Samsung, LG. Atendemos todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-geladeira-curitiba" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Curitiba"
        citySlug="curitiba"
        icon={Refrigerator}
        description="Assistência técnica em conserto de geladeira em Curitiba. Atendemos todos os bairros com diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default ConsertoGeladeiraCuritiba;
