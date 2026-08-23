import { Helmet } from "@/lib/helmet-compat";
import { Zap } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";
import { eletricistaEnrichment } from "@/data/servicoEnrichment";

const enrichment = eletricistaEnrichment("Curitiba");

const EletricistaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Eletricista em Curitiba 24h | NR-10, Laudo e Emergência | Mestre dos Serviços</title>
        <meta name="description" content="Eletricista em Curitiba com NR-10. Instalação de tomadas, disjuntores, chuveiros, quadros, laudo NBR 5410 e emergência em até 90 min. A partir de R$ 99,99." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/eletricista-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Eletricista"
        serviceSlug="eletrica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Zap}
        description="Eletricista residencial e comercial em Curitiba com certificação NR-10. Instalação, manutenção, laudo NBR 5410, atendimento emergencial e regularização Copel."
        services={services.eletrica.services}
        neighborhoods={locations.curitiba.neighborhoods}
        priceTable={enrichment.priceTable}
        priceCatalogCategory="eletrica"
        processSteps={enrichment.processSteps}
        brands={enrichment.brands}
        differentials={enrichment.differentials}
        testimonials={enrichment.testimonials}
        extraFaqs={enrichment.extraFaqs}
      />
    </>
  );
};

export default EletricistaCuritiba;
