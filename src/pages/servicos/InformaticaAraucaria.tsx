import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const InformaticaAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Informática Araucária | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em informática em Araucária. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/informatica-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica em Informática"
        serviceSlug="informatica"
        city="Araucária"
        citySlug="araucaria"
        icon={Monitor}
        description="Assistência técnica em informática em Araucária. Formatação, upgrades, manutenção, redes Wi-Fi."
        services={services.informatica.services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default InformaticaAraucaria;
