import { Helmet } from "react-helmet-async";
import { Tv } from "lucide-react";
import EquipmentPageTemplate from "@/components/EquipmentPageTemplate";
import { equipmentData } from "@/data/equipment";
import TVDefectsDetail from "@/components/TVDefectsDetail";
import TVFAQ from "@/components/TVFAQ";
import TVRepairTimeline from "@/components/TVRepairTimeline";
import TVRepairSchema from "@/components/TVRepairSchema";
import ContextualServiceLinks from "@/components/ContextualServiceLinks";

const ConsertoTV = () => {
  const data = equipmentData.tv;
  return (
    <>
      <Helmet>
        <title>Conserto de TV Curitiba | LED, LCD, Smart TV | Mestre dos Serviços</title>
        <meta name="description" content="Conserto de TV em Curitiba e região. LED, LCD, Smart TV. Samsung, LG, Sony, Philips. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/conserto-tv" />
      </Helmet>
      <EquipmentPageTemplate
        equipment={data.name}
        equipmentSlug={data.slug}
        icon={Tv}
        description="Assistência técnica especializada em conserto de TV LED, LCD e Smart TV de todas as marcas. Diagnóstico preciso e garantia."
        problems={data.problems}
        brands={data.brands}
        equipmentType="TV"
        extraContent={
          <>
            <TVDefectsDetail />
            <TVRepairTimeline />
            <TVFAQ />
            <TVRepairSchema />
            <ContextualServiceLinks
              title="Reparos relacionados"
              links={[
                { to: "/reparo-placa-de-video", anchor: "Reparo de placa (BGA e micro-soldagem)", hint: "Quando o defeito está na placa e não no painel." },
                { to: "/conserto-tv-curitiba", anchor: "Conserto de TV em Curitiba", hint: "Atendimento na capital com visita técnica." },
                { to: "/servicos/conserto-monitor", anchor: "Conserto de monitor", hint: "Monitores LED, IPS e gamer com o mesmo processo." },
                { to: "/assistencia-premium", anchor: "Assistência premium em eletrônicos", hint: "Casos avançados de placa e componentes." },
              ]}
            />
          </>
        }
      />
    </>
  );
};

export default ConsertoTV;
