import { useEffect } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { trackMetaPageView } from "@/lib/metaPixel";
import { Wrench } from "lucide-react";
import ServiceLocationPageTemplate from "@/components/ServiceLocationPageTemplate";
import { locations, services } from "@/data/locations";

/**
 * Landing de campanha marido de aluguel (briefing Rike 28/12/2026).
 * Foco geográfico da única campanha: somente São José dos Pinhais e, no
 * máximo, Boqueirão e Hauer (Curitiba) — não Curitiba inteira nem RMC.
 * Rota /marido-de-aluguel-curitiba mantida (SEO), sem renomear.
 * Condições canônicas: docs/operacao/marido-de-aluguel-precos-condicoes.md
 * CTA principal para o cadastro (quiz salva antes do contato),
 * sem CTA/float de WhatsApp e sem avaliações divergentes nesta experiência.
 */
const FUNNEL_HREF =
  "/orcamento-quiz?servico=marido-de-aluguel&cidade=S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais&source=campanha_marido_curitiba";

const CAMPAIGN_FOCUS_AREAS = [
  "São José dos Pinhais",
  "Boqueirão (Curitiba)",
  "Hauer (Curitiba)",
];

const MaridoAluguelCuritiba = () => {
  useEffect(() => {
    trackMetaPageView();
  }, []);
  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em São José dos Pinhais e nos bairros Boqueirão e Hauer, em Curitiba. Montagem de móveis, instalações e pequenos reparos. Mínimo/visita R$ 99,99 até 20 min. Orçamento grátis por escrito após o cadastro."
        />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/marido-de-aluguel-curitiba" />
      </Helmet>
      <ServiceLocationPageTemplate
        service="Marido de Aluguel"
        serviceSlug="marido-de-aluguel"
        city="Curitiba"
        citySlug="curitiba"
        icon={Wrench}
        description="Montagem, instalações e pequenos reparos com foco em São José dos Pinhais e nos bairros Boqueirão e Hauer, em Curitiba. Mínimo/visita R$ 99,99 até 20 minutos, material à parte e valor final fechado por escrito antes da execução."
        services={services["marido-de-aluguel"].services}
        neighborhoods={locations.curitiba.neighborhoods}
        campaignFunnel
        campaignFocusAreas={CAMPAIGN_FOCUS_AREAS}
        funnelHref={FUNNEL_HREF}
        processSteps={[
          {
            title: "Faça seu cadastro",
            description:
              "Descreva o serviço com fotos, medidas e endereço. O cadastro é salvo antes de qualquer contato.",
          },
          {
            title: "Triagem e estimativa",
            description:
              "Orçamento grátis somente por escrito, após a triagem. Estimativa automática é aproximação.",
          },
          {
            title: "Valor fechado por escrito",
            description:
              "Escopo, material (cliente já tem a peça) e valor final combinados previamente.",
          },
          {
            title: "Visita agendada",
            description:
              "Mínimo/visita R$ 99,99 até 20 min, de estacionar a finalizar. Praticamente 24h, com agendamento.",
          },
        ]}
        priceTable={[
          { item: "Cortina / prateleira / suporte de TV", price: "R$ 120", note: "Material à parte" },
          { item: "Torneira / chuveiro / fechadura", price: "R$ 150", note: "Material/peça do cliente" },
          { item: "Montagem de móveis", price: "R$ 180", note: "Varia conforme item e adaptação" },
          {
            item: "Mínimo/visita (até 20 min)",
            price: "R$ 99,99",
            note: "Visita incluída; ~30 min = R$ 150 total",
          },
        ]}
        extraFaqs={[
          {
            q: "Qual é o foco de atendimento desta campanha?",
            a: "São José dos Pinhais e, em Curitiba, somente os bairros Boqueirão e Hauer. A área de atendimento regular e as condições de emergência seguem as regras gerais do serviço, confirmadas por escrito na triagem.",
          },
          {
            q: "A visita é somada ao valor do serviço?",
            a: "Não. A visita é abatida/incluída no serviço: o total é o maior valor entre R$ 99,99 e o cálculo do serviço/tempo/adicionais. Ex.: 1 furo só = R$ 99,99 total; guarda-roupa 4 portas = R$ 400 e só. O orçamento é grátis somente por escrito, após o cadastro com fotos e detalhes.",
          },
          {
            q: "Preciso já ter o material ou a peça?",
            a: "Sim. O cliente já tem o material/peça a instalar ou substituir. Se faltar peça identificada na visita, combina-se na hora: o cliente comprar é mais barato; se o prestador buscar, cobra-se a logística/tempo.",
          },
          {
            q: "Vocês atendem emergência e fins de semana?",
            a: "Atendimento praticamente 24h, todos os dias, somente com agendamento e conforme o serviço. Emergência a partir de R$ 500, com condições próprias por situação (fechadura 24h só sem invasão/arrombamento e com fechadura nova em mãos).",
          },
          {
            q: "Qual a garantia?",
            a: "Fiação de cobre com terminais de qualidade tem garantia superior a 20 anos. Demais serviços seguem a praxe de 90 dias.",
          },
        ]}
      />
    </>
  );
};

export default MaridoAluguelCuritiba;
