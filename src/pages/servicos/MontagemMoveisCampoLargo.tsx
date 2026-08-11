import { Helmet } from "react-helmet-async";
import { Armchair } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";

const neighborhoods = [
  "Centro", "Botiatuva", "Ferraria", "Itaqui", "Rondinha",
  "São Silvestre", "Três Córregos", "Vila Bancária",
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

const MontagemMoveisCampoLargo = () => {
  return (
    <>
      <Helmet>
        <title>Montagem de Móveis Campo Largo | Montador Profissional | Mestre dos Serviços</title>
        <meta name="description" content="Montagem e desmontagem de móveis em Campo Largo. Guarda-roupas, camas, estantes, mesas. Orçamento grátis. WhatsApp: (41) 99745-2053" />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/montagem-moveis-campo-largo" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Montagem de Móveis"
        serviceSlug="montagem-moveis"
        city="Campo Largo"
        citySlug="campo-largo"
        icon={Armchair}
        description="Montagem e desmontagem de móveis em Campo Largo. Guarda-roupas, camas, estantes, mesas, móveis planejados."
        services={services}
        neighborhoods={neighborhoods}
      />
    </>
  );
};

export default MontagemMoveisCampoLargo;
