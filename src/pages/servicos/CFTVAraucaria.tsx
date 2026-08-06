import { Helmet } from "react-helmet-async";
import { Camera } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const CFTVAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Instalação de Câmeras e CFTV em Araucária | Mestre dos Serviços</title>
        <meta name="description" content="Instalação de câmeras e CFTV em Araucária. Câmeras de segurança, DVR, alarmes, cerca elétrica. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/cftv-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="CFTV e Segurança"
        serviceSlug="cftv"
        city="Araucária"
        citySlug="araucaria"
        icon={Camera}
        description="Instalação de câmeras e sistemas de segurança em Araucária. CFTV, alarmes, cerca elétrica."
        services={services.cftv.services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default CFTVAraucaria;
