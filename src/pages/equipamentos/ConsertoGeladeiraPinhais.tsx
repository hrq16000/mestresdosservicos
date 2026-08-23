import { Helmet } from "@/lib/helmet-compat";
import { Refrigerator } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoGeladeiraPinhais = () => {
  const data = equipmentData.geladeira;
  return (
    <>
      <Helmet>
        <title>Conserto de Geladeira Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de geladeira em Pinhais. Brastemp, Consul, Electrolux, Samsung, LG. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-geladeira-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Pinhais"
        citySlug="pinhais"
        icon={Refrigerator}
        description="Assistência técnica em conserto de geladeira em Pinhais. Diagnóstico preciso e garantia no serviço."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default ConsertoGeladeiraPinhais;
