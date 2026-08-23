import { Helmet } from "@/lib/helmet-compat";
import { Camera } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const CFTVSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Instalação de Câmeras CFTV São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Instalação de câmeras e CFTV em São José dos Pinhais. Câmeras de segurança, DVR, alarmes. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/cftv-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="CFTV e Segurança"
        serviceSlug="cftv"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Camera}
        description="Instalação de câmeras e sistemas de segurança em São José dos Pinhais. CFTV, alarmes."
        services={services.cftv.services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default CFTVSaoJose;
