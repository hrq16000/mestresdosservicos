import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricistaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Curitiba | Serviços Elétricos | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Curitiba. Instalação de tomadas, disjuntores, luminárias, chuveiros elétricos. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/eletricista-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Zap}
        description="Serviços elétricos profissionais em Curitiba. Instalação, manutenção e reparos com garantia e preço justo."
        services={services.eletrica.services}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default EletricistaCuritiba;
