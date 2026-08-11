import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { montagemMoveisEnrichment } from "@/data/servicoEnrichment";

const enrichment = montagemMoveisEnrichment("Curitiba");

const neighborhoods = [
  "Centro", "Batel", "Água Verde", "Portão", "Bigorrilho", "Champagnat",
  "Cabral", "Juvevê", "Alto da XV", "Cristo Rei", "Jardim Social", "Tarumã",
  "Bacacheri", "Boa Vista", "Tingui", "Atuba", "Santa Felicidade", "Cascatinha",
  "Mercês", "São Francisco", "Centro Cívico", "Alto da Glória", "Rebouças",
  "Prado Velho", "Jardim Botânico", "Hauer", "Boqueirão", "Xaxim", "Pinheirinho",
  "Capão Raso", "Novo Mundo", "Fazendinha", "Santa Quitéria", "Campo Comprido",
  "Mossunguê", "Ecoville", "Campina do Siqueira", "Vila Izabel", "Seminário",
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
  "Montagem de berços",
  "Montagem de painéis de TV",
];

const MontagemMoveisCuritiba = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Curitiba | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas. Atendemos todos os bairros. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Curitiba"
        citySlug="curitiba"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Curitiba. Guarda-roupas, camas, estantes, mesas, móveis planejados. Atendemos todos os bairros."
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

export default MontagemMoveisCuritiba;
