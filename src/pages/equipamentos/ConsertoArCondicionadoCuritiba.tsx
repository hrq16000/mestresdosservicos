import { Helmet } from "react-helmet-async";
import { AirVent } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import { locations } from "@/data/locations";

const ConsertoArCondicionadoCuritiba = () => {
  const data = equipmentData["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Conserto de Ar-Condicionado Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ar-condicionado em Curitiba. Split, janela, inverter. LG, Samsung, Electrolux. Todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ar-condicionado-curitiba" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        city="Curitiba"
        citySlug="curitiba"
        icon={AirVent}
        description="Assistência técnica em conserto de ar-condicionado em Curitiba. Split, janela e inverter. Atendemos todos os bairros."
        problems={data.problems}
        brands={data.brands}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default ConsertoArCondicionadoCuritiba;
