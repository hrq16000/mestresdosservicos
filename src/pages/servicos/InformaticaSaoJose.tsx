import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const InformaticaSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Informática São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em informática em São José dos Pinhais. Formatação, upgrades, redes Wi-Fi. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/informatica-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica em Informática"
        serviceSlug="informatica"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Monitor}
        description="Assistência técnica em informática em São José dos Pinhais. Formatação, upgrades, manutenção."
        services={services.informatica.services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default InformaticaSaoJose;
