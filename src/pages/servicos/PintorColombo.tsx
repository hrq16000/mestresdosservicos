import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const PintorColombo = () => {
  return (
    <>
      <Helmet>
        <title>Pintor em Colombo | Serviços de Pintura | Mestre dos Serviços</title>
        <meta name="description" content="Pintor em Colombo. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/pintor-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Pintor"
        serviceSlug="pintura"
        city="Colombo"
        citySlug="colombo"
        icon={PaintBucket}
        description="Serviços de pintura profissional em Colombo. Residencial, comercial, acabamento de alto padrão."
        services={services.pintura.services}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default PintorColombo;
