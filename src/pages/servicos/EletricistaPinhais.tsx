import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricistaPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Pinhais | Serviços Elétricos | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Pinhais. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Pinhais"
        citySlug="pinhais"
        icon={Zap}
        description="Serviços elétricos profissionais em Pinhais. Instalação, manutenção e reparos com garantia."
        services={services.eletrica.services}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default EletricistaPinhais;
