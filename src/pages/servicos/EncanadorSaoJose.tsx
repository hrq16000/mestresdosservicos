import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em São José dos Pinhais. Conserto de vazamentos, instalação de louças, torneiras. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em São José dos Pinhais. Vazamentos, instalação, manutenção."
        services={services.hidraulica.services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default EncanadorSaoJose;
