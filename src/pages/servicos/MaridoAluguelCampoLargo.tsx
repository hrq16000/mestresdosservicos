import { Helmet } from "react-helmet-async";
import { Wrench } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const MaridoAluguelCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Campo Largo | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel em Campo Largo. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/marido-de-aluguel-campo-largo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Marido de Aluguel"
        serviceSlug="marido-de-aluguel"
        city="Campo Largo"
        citySlug="campo-largo"
        icon={Wrench}
        description="Serviços de marido de aluguel em Campo Largo. Montagem, instalações, reparos com garantia."
        services={services["marido-de-aluguel"].services}
        neighborhoods={locations["campo-largo"].neighborhoods}
      />
    </>
  );
};

export default MaridoAluguelCampoLargo;
