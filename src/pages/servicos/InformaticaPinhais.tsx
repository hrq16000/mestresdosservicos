import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const InformaticaPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Informática Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em informática em Pinhais. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/informatica-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica em Informática"
        serviceSlug="informatica"
        city="Pinhais"
        citySlug="pinhais"
        icon={Monitor}
        description="Assistência técnica em informática em Pinhais. Formatação, upgrades, manutenção, redes Wi-Fi."
        services={services.informatica.services}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default InformaticaPinhais;
