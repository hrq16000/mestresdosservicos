import { Helmet } from "react-helmet-async";
import { Wrench } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const MaridoAluguelColombo = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Colombo | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel em Colombo. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/marido-de-aluguel-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Marido de Aluguel"
        serviceSlug="marido-de-aluguel"
        city="Colombo"
        citySlug="colombo"
        icon={Wrench}
        description="Serviços de marido de aluguel em Colombo. Montagem, instalações, reparos com garantia."
        services={services["marido-de-aluguel"].services}
        neighborhoods={locations.colombo.neighborhoods}
      />
    </>
  );
};

export default MaridoAluguelColombo;
