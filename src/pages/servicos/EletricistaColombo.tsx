import { Helmet } from "@/lib/helmet-compat";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricistaColombo = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Colombo | Serviços Elétricos | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Colombo. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Colombo"
        citySlug="colombo"
        icon={Zap}
        description="Serviços elétricos profissionais em Colombo. Instalação, manutenção e reparos com garantia."
        services={services.eletrica.services}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default EletricistaColombo;
