import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const PintorAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Pintor em Araucária | Serviços de Pintura | Mestre dos Serviços</title>
        <meta name="description" content="Pintor em Araucária. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/pintor-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Pintor"
        serviceSlug="pintura"
        city="Araucária"
        citySlug="araucaria"
        icon={PaintBucket}
        description="Serviços de pintura profissional em Araucária. Residencial, comercial, acabamento de alto padrão."
        services={services.pintura.services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default PintorAraucaria;
