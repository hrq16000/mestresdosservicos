import { Helmet } from "@/lib/helmet-compat";
import { Droplets } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";
import { hidraulicaEnrichment } from "@/data/servicoEnrichment";

const enrichment = hidraulicaEnrichment("Curitiba");

const EncanadorCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Encanador em Curitiba 24h | Vazamento, Desentupimento, Geofone | Mestre dos Serviços</title>
        <meta name="description" content="Encanador em Curitiba com geofone para detecção de vazamento, desentupimento, instalação de aquecedor. Emergência em até 90 min. A partir de R$ 99,99." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/encanador-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Encanador"
        serviceSlug="hidraulica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Droplets}
        description="Encanador em Curitiba para vazamento, desentupimento, detecção com geofone, instalação de aquecedor a gás e caixa d'água. Emergência 24h e garantia conforme CDC."
        services={services.hidraulica.services}
        neighborhoods={locations.curitiba.neighborhoods}
        priceTable={enrichment.priceTable}
        processSteps={enrichment.processSteps}
        brands={enrichment.brands}
        differentials={enrichment.differentials}
        testimonials={enrichment.testimonials}
        extraFaqs={enrichment.extraFaqs}
      />
    </>
  );
};

export default EncanadorCuritiba;
