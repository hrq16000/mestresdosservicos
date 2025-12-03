import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const EncanadorCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Curitiba | Serviços Hidráulicos | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Curitiba. Conserto de vazamentos, instalação de louças, torneiras, chuveiros. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://mestredosservicos.com.br/encanador-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Droplets}
        description="Serviços hidráulicos profissionais em Curitiba. Vazamentos, instalação, manutenção com garantia."
        services={services.hidraulica.services}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default EncanadorCuritiba;
