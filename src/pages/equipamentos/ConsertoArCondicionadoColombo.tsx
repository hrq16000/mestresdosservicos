import { Helmet } from "@/lib/helmet-compat";
import { AirVent } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoArCondicionadoColombo = () => {
  const data = equipmentData["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Conserto de Ar-Condicionado Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ar-condicionado em Colombo. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ar-condicionado-colombo" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Colombo"
        citySlug="colombo"
        icon={AirVent}
        description="Assistência técnica em conserto de ar-condicionado em Colombo. Split, janela e inverter."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default ConsertoArCondicionadoColombo;
