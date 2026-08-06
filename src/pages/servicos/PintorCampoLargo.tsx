import { Helmet } from "react-helmet-async";
import { PaintBucket } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const PintorCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Pintor em Campo Largo | Serviços de Pintura | Mestre dos Serviços</title>
        <meta name="description" content="Pintor em Campo Largo. Pintura residencial e comercial, acabamento de alto padrão, textura. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/pintor-campo-largo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Pintor"
        serviceSlug="pintura"
        city="Campo Largo"
        citySlug="campo-largo"
        icon={PaintBucket}
        description="Serviços de pintura profissional em Campo Largo. Residencial, comercial, acabamento de alto padrão."
        services={services.pintura.services}
        neighborhoods={locations["campo-largo"].neighborhoods}
      />
    </>
  );
};

export default PintorCampoLargo;
