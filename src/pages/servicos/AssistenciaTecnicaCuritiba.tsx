import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const AssistenciaTecnicaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Curitiba | Conserto de Eletrodomésticos | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em Curitiba. Conserto de eletrodomésticos, linha branca, linha marrom, ferramentas. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/assistencia-tecnica-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica"
        serviceSlug="assistencia-tecnica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Settings}
        description="Assistência técnica em Curitiba. Conserto de eletrodomésticos, linha branca, linha marrom e ferramentas."
        services={services["assistencia-tecnica"].services}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default AssistenciaTecnicaCuritiba;
