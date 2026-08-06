import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { montagemMoveisEnrichment } from "@/data/servicoEnrichment";

const enrichment = montagemMoveisEnrichment("São José dos Pinhais");

const neighborhoods = [
  "Centro", "Afonso Pena", "Cidade Jardim", "Boqueirão", "Costeira",
  "Guatupê", "Ipê", "São Pedro", "Aristocrata", "Boneca do Iguaçu",
  "Cruzeiro", "Del Rey", "Ouro Fino", "Quissisana", "Rio Pequeno",
  "São Domingos", "São Marcos", "Academia", "Águas Belas", "Aviação",
];

const services = [
  "Montagem de guarda-roupas",
  "Montagem de camas e beliches",
  "Montagem de estantes e racks",
  "Montagem de mesas e cadeiras",
  "Montagem de cômodas",
  "Montagem de escrivaninhas",
  "Desmontagem para mudança",
  "Remontagem pós-mudança",
  "Móveis planejados",
  "Móveis modulados",
];

const MontagemMoveisSaoJose = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis São José dos Pinhais | Montador | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em São José dos Pinhais. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-sao-jose-dos-pinhais" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="São José dos Pinhais"
        citySlug="sao-jose-dos-pinhais"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em São José dos Pinhais. Guarda-roupas, camas, estantes, mesas, móveis planejados."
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

export default MontagemMoveisSaoJose;
