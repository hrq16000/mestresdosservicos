import { Helmet } from "@/lib/helmet-compat";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Pinhais | Serviços Hidráulicos | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Pinhais. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Pinhais"
        citySlug="pinhais"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em Pinhais. Vazamentos, instalação, manutenção com garantia."
        services={services.hidraulica.services}
        neighborhoods={locations.pinhais.neighborhoods}
      />
    </>
  );
};

export default EncanadorPinhais;
