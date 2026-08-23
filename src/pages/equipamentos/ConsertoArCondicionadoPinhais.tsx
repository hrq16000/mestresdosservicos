import { Helmet } from "@/lib/helmet-compat";
import { AirVent } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoArCondicionadoPinhais = () => {
  const data = equipmentData["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Conserto de Ar-Condicionado Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ar-condicionado em Pinhais. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ar-condicionado-pinhais" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Pinhais"
        citySlug="pinhais"
        icon={AirVent}
        description="Assistência técnica em conserto de ar-condicionado em Pinhais. Split, janela e inverter."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default ConsertoArCondicionadoPinhais;
