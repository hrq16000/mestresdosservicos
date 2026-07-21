import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";
import { assistenciaTecnicaEnrichment } from "@/data/servicoEnrichment";

const enrichment = assistenciaTecnicaEnrichment("Curitiba");

const AssistenciaTecnicaCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Conserto de TV Smart e Assistência Técnica em Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Assistência técnica em Curitiba: conserto de TV Smart (Samsung, LG, Sony, TCL), geladeira, máquina de lavar, ar-condicionado. Domicílio, garantia 90 dias. A partir de R$ 99,99." />
        <link rel="canonical" href="https://mestredosservicos.com.br/assistencia-tecnica-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Assistência Técnica"
        serviceSlug="assistencia-tecnica"
        city="Curitiba"
        citySlug="curitiba"
        icon={Settings}
        description="Conserto de TV Smart (LED/QLED/OLED), geladeira, máquina de lavar, ar-condicionado e ferramentas elétricas em Curitiba. Atendimento em domicílio, peças originais ou paralelas, garantia de 90 dias."
        services={services["assistencia-tecnica"].services}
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

export default AssistenciaTecnicaCuritiba;
