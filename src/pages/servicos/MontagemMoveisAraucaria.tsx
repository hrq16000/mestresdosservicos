import { Helmet } from "@/lib/helmet-compat";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";

const neighborhoods = [
  "Centro", "Chapada", "Costeira", "Iguaçu", "Thomaz Coelho",
  "Tindiquera", "Cachoeira", "Capela Velha", "Fazenda Velha",
];

const services = [
  "Montagem de guarda-roupas",
  "Montagem de camas e beliches",
  "Montagem de estantes e racks",
  "Montagem de mesas e cadeiras",
  "Desmontagem para mudança",
  "Remontagem pós-mudança",
  "Móveis planejados",
];

const MontagemMoveisAraucaria = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Araucária | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Araucária. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-araucaria" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Araucária"
        citySlug="araucaria"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Araucária. Guarda-roupas, camas, estantes, mesas, móveis planejados."
        services={services}
        neighborhoods={neighborhoods}
      />
    </>
  );
};

export default MontagemMoveisAraucaria;
