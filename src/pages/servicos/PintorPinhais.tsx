import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const PintorPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Pintor em Pinhais | Serviços de Pintura | Mestre dos Serviços</title>
        <meta name="description" content="Pintor em Pinhais. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/pintor-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Pintor"
        serviceSlug="pintura"
        city="Pinhais"
        citySlug="pinhais"
        icon={PaintBucket}
        description="Serviços de pintura profissional em Pinhais. Residencial, comercial, acabamento de alto padrão."
        services={services.pintura.services}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default PintorPinhais;
