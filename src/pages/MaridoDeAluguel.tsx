import { Helmet } from "@/lib/helmet-compat";
import { Wrench } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";

const MaridoDeAluguel = () => {
  const services = [
    "Montagem de móveis",
    "Fixação de suportes de TV",
    "Fixação de quadros e espelhos",
    "Instalação de prateleiras",
    "Pequenos consertos",
    "Troca de fechaduras",
    "Ajustes em portas e janelas",
    "Instalação de varais",
    "Instalação de cortinas e persianas",
    "Reparos em móveis",
    "Instalação de acessórios de banheiro",
    "Soluções rápidas e práticas",
  ];

  const rich = pillarContent["marido-de-aluguel"];

  const relatedLinks = [
    { label: "FAQ - Marido de Aluguel", href: "/faq-marido-de-aluguel" },
    { label: "Sobre Marido de Aluguel", href: "/sobre-marido-de-aluguel" },
    { label: "Montagem de Móveis", href: "/montagem-moveis" },
    { label: "Marido de Aluguel Curitiba", href: "/marido-aluguel-curitiba" },
    { label: "Marido de Aluguel São José dos Pinhais", href: "/marido-aluguel-sao-jose-dos-pinhais" },
    { label: "Marido de Aluguel Pinhais", href: "/marido-aluguel-pinhais" },
    { label: "Marido de Aluguel Colombo", href: "/marido-aluguel-colombo" },
  ];

  return (
    <>
      <Helmet>
        <title>Marido de Aluguel em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Marido de aluguel em Curitiba e região. Montagem de móveis, fixação de TVs, pequenos consertos. Orçamento de fixações por furo em alvenaria ou por tempo. Solicite pelo WhatsApp"
        />
      </Helmet>
      <ServicePageTemplate
        title="Marido de Aluguel"
        subtitle="Soluções rápidas e práticas para sua casa"
        description="Montagem de móveis, fixação de suportes, TVs, quadros, prateleiras, pequenos consertos e muito mais."
        icon={Wrench}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        offerMinPrice={99.99}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        schemaData={{
          serviceName: "Marido de Aluguel",
          serviceDescription: "Marido de aluguel em Curitiba e região. Montagem de móveis, fixação de TVs, pequenos consertos.",
          serviceUrl: "https://www.mestredosservicos.com.br/marido-de-aluguel",
          serviceType: "Handyman"
        }}
      />
    </>
  );
};

export default MaridoDeAluguel;
