import { Helmet } from "react-helmet-async";
import { Layers } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";
import CasesRelacionadosBlock from "@/components/CasesRelacionadosBlock";

const Drywall = () => {
  const services = [
    "Divisórias internas em drywall (Knauf, Placo, Gypsum)",
    "Forro liso e rebaixado com sanca de LED",
    "Painéis ripados decorativos",
    "Nichos, prateleiras e fechamento de viga",
    "Isolamento acústico com lã de rocha/vidro",
    "Shafts e casa de máquinas para ar-condicionado",
    "Acabamento com massa corrida pronto para pintura",
    "Reparos em drywall existente",
    "Forro acústico para home theater",
    "Projetos comerciais (lojas, salas, consultórios)",
    "Atendimento em Curitiba e RM",
    "Orçamento por m² ou por escopo fechado",
  ];
  const relatedLinks = [
    { label: "Pintura Profissional", href: "/pintura" },
    { label: "Elétrica Profissional", href: "/eletrica" },
    { label: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { label: "Atendimento em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
    { label: "Atendimento em Pinhais", href: "/pinhais" },
  ];
  const rich = pillarContent["drywall"];
  return (
    <>
      <Helmet>
        <title>Drywall em Curitiba: Divisórias, Forro e Sancas | Mestre dos Serviços</title>
        <meta name="description" content="Instalação de drywall em Curitiba e RM: divisórias, forro rebaixado, sancas de LED, painéis ripados e isolamento acústico. Knauf, Placo, Gypsum. WhatsApp (41) 99745-2053." />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/drywall" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Drywall em Curitiba: Divisórias, Forro e Sancas" />
        <meta property="og:description" content="Drywall residencial e comercial em Curitiba e RM: divisórias, forro rebaixado, sancas de LED, isolamento acústico. Knauf, Placo, Gypsum." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/drywall" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Drywall", item: "https://www.mestredosservicos.com.br/drywall" },
          ],
        })}</script>
      </Helmet>
      <ServicePageTemplate
        title="Drywall: Divisórias, Forro e Sancas em Curitiba"
        subtitle="Knauf, Placo e Gypsum com acabamento pronto para pintura"
        description="Drywall residencial e comercial em Curitiba e RM com isolamento acústico, sancas de LED e acabamento profissional."
        icon={Layers}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        extraSections={<CasesRelacionadosBlock service="/drywall" />}
        schemaData={{
          serviceName: "Drywall",
          serviceDescription: "Instalação de drywall, forro, sancas e painéis ripados em Curitiba e RM.",
          serviceUrl: "https://www.mestredosservicos.com.br/drywall",
          serviceType: "HomeAndConstructionBusiness",
        }}
      />
    </>
  );
};

export default Drywall;