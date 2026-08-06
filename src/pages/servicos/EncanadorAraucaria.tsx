import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Araucária | Serviços Hidráulicos | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Araucária. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Araucária"
        citySlug="araucaria"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em Araucária. Vazamentos, instalação, manutenção com garantia."
        services={services.hidraulica.services}
        neighborhoods={locations.araucaria.neighborhoods}
      />
    </>
  );
};

export default EncanadorAraucaria;
