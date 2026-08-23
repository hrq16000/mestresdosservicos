import { Helmet } from "@/lib/helmet-compat";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricsistaAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Araucária | Serviços Elétricos | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Araucária. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Araucária"
        citySlug="araucaria"
        icon={Zap}
        description="Serviços elétricos profissionais em Araucária. Instalação, manutenção e reparos com garantia."
        services={services.eletrica.services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default EletricsistaAraucaria;
