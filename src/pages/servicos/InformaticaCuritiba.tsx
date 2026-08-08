import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import InformaticaClusterLinks from "@/components/InformaticaClusterLinks";
import { locations, services } from "@/data/locations";

const InformaticaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Assistência Técnica em Informática Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em informática em Curitiba. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/informatica-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica em Informática"
        serviceSlug="informatica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Monitor}
        description="Assistência técnica em informática em Curitiba. Formatação, upgrades, manutenção, redes Wi-Fi."
        services={services.informatica.services}
        neighborhoods={locations.curitiba.neighborhoods}
        extraContent={
          <InformaticaClusterLinks
            currentPath="/informatica-curitiba"
            title="Serviços de informática relacionados em Curitiba"
            subtitle="Escolha o serviço adequado ao seu caso — atendimento em domicílio na capital e região metropolitana, com triagem por fotos e vídeos."
          />
        }
      />
    </>
  );
};

export default InformaticaCuritiba;
