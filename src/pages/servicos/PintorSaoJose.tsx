import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const PintorSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Pintor em São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Pintor em São José dos Pinhais. Pintura residencial e comercial, acabamento de alto padrão. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/pintor-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Pintor"
        serviceSlug="pintura"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={PaintBucket}
        description="Serviços de pintura profissional em São José dos Pinhais. Residencial, comercial, acabamento."
        services={services.pintura.services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default PintorSaoJose;
