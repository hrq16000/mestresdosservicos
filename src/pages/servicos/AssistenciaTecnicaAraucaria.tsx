import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const AssistenciaTecnicaAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Araucária | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em Araucária. Conserto de eletrodomésticos, linha branca, linha marrom, ferramentas. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/assistencia-tecnica-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica"
        serviceSlug="assistencia-tecnica"
        city="Araucária"
        citySlug="araucaria"
        icon={Settings}
        description="Assistência técnica em Araucária. Conserto de eletrodomésticos, linha branca, linha marrom e ferramentas."
        services={services["assistencia-tecnica"].services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default AssistenciaTecnicaAraucaria;
