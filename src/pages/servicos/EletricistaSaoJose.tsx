import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricistaSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em São José dos Pinhais. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Zap}
        description="Serviços elétricos profissionais em São José dos Pinhais. Instalação, manutenção e reparos com garantia."
        services={services.eletrica.services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default EletricistaSaoJose;
