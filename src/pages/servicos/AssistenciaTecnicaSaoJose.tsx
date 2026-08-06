import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const AssistenciaTecnicaSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em São José dos Pinhais. Conserto de eletrodomésticos, linha branca, linha marrom, ferramentas. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/assistencia-tecnica-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica"
        serviceSlug="assistencia-tecnica"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Settings}
        description="Assistência técnica em São José dos Pinhais. Conserto de eletrodomésticos, linha branca, linha marrom e ferramentas."
        services={services["assistencia-tecnica"].services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default AssistenciaTecnicaSaoJose;
