import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorColombo = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Colombo | Serviços Hidráulicos | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Colombo. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Colombo"
        citySlug="colombo"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em Colombo. Vazamentos, instalação, manutenção com garantia."
        services={services.hidraulica.services}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default EncanadorColombo;
