import { Helmet } from "react-helmet-async";
import { AirVent } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";

const ConsertoArCondicionado = () => {
  const data = equipmentData["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Conserto de Ar-Condicionado Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de ar-condicionado em Curitiba e região. Split, janela, inverter. LG, Samsung, Electrolux. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-ar-condicionado" />
      </Helmet>
      <div className="container mx-auto px-4 pt-6">
        <PrecisoTecnicoBanner variant="ar-condicionado" />
      </div>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={AirVent}
        description="Assistência técnica especializada em conserto de ar-condicionado split, janela e inverter. Todas as marcas com garantia."
        problems={data.problems}
        brands={data.brands}
      />
    </>
  );
};

export default ConsertoArCondicionado;
