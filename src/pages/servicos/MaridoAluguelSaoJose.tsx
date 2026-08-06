import { Helmet } from "react-helmet-async";
import { Wrench } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const MaridoAluguelSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em São José dos Pinhais | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel em São José dos Pinhais. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/marido-de-aluguel-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Marido de Aluguel"
        serviceSlug="marido-de-aluguel"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Wrench}
        description="Serviços de marido de aluguel em São José dos Pinhais. Montagem, instalações, reparos."
        services={services["marido-de-aluguel"].services}
        neighborhoods={locations["sao-jose-dos-pinhais"].neighborhoods}
      />
    </>
  );
};

export default MaridoAluguelSaoJose;
