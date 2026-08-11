import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { montagemMoveisEnrichment } from "@/data/servicoEnrichment";

const enrichment = montagemMoveisEnrichment("Pinhais");

const neighborhoods = [
  "Centro", "Emiliano Perneta", "Estância Pinhais", "Jardim Amélia",
  "Maria Antonieta", "Palmital", "Pineville", "Vargem Grande", "Vila Amélia",
  "Weissópolis", "Alto Tarumã", "Graciosa", "Sete Vilas",
];

const services = [
  "Montagem de guarda-roupas",
  "Montagem de camas e beliches",
  "Montagem de estantes e racks",
  "Montagem de mesas e cadeiras",
  "Montagem de cômodas",
  "Desmontagem para mudança",
  "Remontagem pós-mudança",
  "Móveis planejados",
];

const MontagemMoveisPinhais = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Pinhais | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Pinhais. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Pinhais"
        citySlug="pinhais"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Pinhais. Guarda-roupas, camas, estantes, mesas, móveis planejados."
        services={services}
        neighborhoods={neighborhoods}
        priceTable={enrichment.priceTable}
        priceCatalogCategory="montagem-moveis"
        processSteps={enrichment.processSteps}
        brands={enrichment.brands}
        differentials={enrichment.differentials}
        testimonials={enrichment.testimonials}
        extraFaqs={enrichment.extraFaqs}
      />
    </>
  );
};

export default MontagemMoveisPinhais;
