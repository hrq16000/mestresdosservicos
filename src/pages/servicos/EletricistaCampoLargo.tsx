import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EletricistaCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Campo Largo | Serviços Elétricos | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Campo Largo. Instalação elétrica, tomadas, disjuntores, luminárias. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-campo-largo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Campo Largo"
        citySlug="campo-largo"
        icon={Zap}
        description="Serviços elétricos profissionais em Campo Largo. Instalação, manutenção e reparos com garantia."
        services={services.eletrica.services}
        neighborhoods={locations["campo-largo"].neighborhoods}
      />
    </>
  );
};

export default EletricistaCampoLargo;
