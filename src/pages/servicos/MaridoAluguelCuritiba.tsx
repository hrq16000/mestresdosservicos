import { Helmet } from "react-helmet-async";
import { Wrench } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

const MaridoAluguelCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Marido de aluguel em Curitiba. Montagem de móveis, instalações, pequenos reparos. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/marido-de-aluguel-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Marido de Aluguel"
        serviceSlug="marido-de-aluguel"
        city="Curitiba"
        citySlug="curitiba"
        icon={Wrench}
        description="Serviços de marido de aluguel em Curitiba. Montagem, instalações, reparos com profissionais qualificados."
        services={services["marido-de-aluguel"].services}
        neighborhoods={locations.curitiba.neighborhoods}
      />
    </>
  );
};

export default MaridoAluguelCuritiba;
