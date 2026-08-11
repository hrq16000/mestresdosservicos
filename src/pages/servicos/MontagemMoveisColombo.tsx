import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { montagemMoveisEnrichment } from "@/data/servicoEnrichment";

const enrichment = montagemMoveisEnrichment("Colombo");

const neighborhoods = [
  "Centro", "Alto Maracanã", "Atuba", "Campo Pequeno", "Fátima",
  "Guaraituba", "Jardim Osasco", "Maracanã", "Monza", "Roça Grande",
  "Santa Terezinha", "São Gabriel", "Arruda", "Colônia Faria",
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

const MontagemMoveisColombo = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Colombo | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Colombo. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-colombo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Colombo"
        citySlug="colombo"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Colombo. Guarda-roupas, camas, estantes, mesas, móveis planejados."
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

export default MontagemMoveisColombo;
