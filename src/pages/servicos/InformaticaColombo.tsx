import { Helmet } from "@/lib/helmet-compat";
import { Monitor } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const InformaticaColombo = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica Informática Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em informática em Colombo. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/informatica-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica em Informática"
        serviceSlug="informatica"
        city="Colombo"
        citySlug="colombo"
        icon={Monitor}
        description="Assistência técnica em informática em Colombo. Formatação, upgrades, manutenção, redes Wi-Fi."
        services={services.informatica.services}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default InformaticaColombo;
