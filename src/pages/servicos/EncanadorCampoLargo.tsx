import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Campo Largo | Serviços Hidráulicos | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Campo Largo. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-campo-largo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Campo Largo"
        citySlug="campo-largo"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em Campo Largo. Vazamentos, instalação, manutenção com garantia."
        services={services.hidraulica.services}
        neighborhoods={locations["campo-largo"].neighborhoods}
      />
    </>
  );
};

export default EncanadorCampoLargo;
