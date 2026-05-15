import { Helmet } from "react-helmet-async";
import { Lock } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";

const Fechaduras = () => {
  const services = [
    "Abertura de porta sem dano",
    "Troca de fechadura simples e tetra",
    "Troca de segredo (mesma fechadura)",
    "Instalação de fechadura digital biométrica",
    "Cópia de chave Pado, Stam, La Fonte",
    "Cópia de chave tetra registrada",
    "Reparo em fechadura emperrada",
    "Plantão chaveiro 24h",
    "Instalação de fechadura elétrica",
    "Configuração de app para fechadura digital (Yale, Tedge, Intelbras)",
    "Atendimento a condomínios",
    "Troca de cilindro Yale, Pado, Stam",
  ];

  const relatedLinks = [
    { label: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { label: "CFTV e Segurança", href: "/cftv" },
    { label: "Alarmes Residenciais", href: "/alarmes-pilar" },
    { label: "Elétrica Profissional", href: "/eletrica" },
    { label: "Mestre dos Serviços em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
  ];

  const rich = pillarContent["fechaduras"];

  return (
    <>
      <Helmet>
        <title>Chaveiro 24h e Troca de Fechadura em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Chaveiro 24h em Curitiba e RM. Abertura sem dano, troca de fechadura, troca de segredo, instalação de fechadura digital biométrica Yale, Intelbras, Tedge. Atendimento a condomínios. A partir de R$ 99,99. WhatsApp (41) 99745-2053."
        />
        <meta
          name="keywords"
          content="chaveiro curitiba, chaveiro 24h, troca fechadura curitiba, fechadura digital, biometria, yale, intelbras, tedge, abertura porta travada, condominio"
        />
        <meta property="og:title" content="Chaveiro 24h e Fechaduras em Curitiba | Mestre dos Serviços" />
        <meta property="og:description" content="Abertura sem dano, troca de segredo, fechadura digital. Atendimento 24h em Curitiba e RM." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/fechaduras" />
      </Helmet>
      <ServicePageTemplate
        title="Fechaduras & Chaveiro 24h"
        subtitle="Abertura sem dano, troca e fechaduras digitais"
        description="Chaveiro técnico em Curitiba e RM com plantão 24h, abertura não-destrutiva, troca de segredo, fechaduras tetra e digitais Yale, Intelbras e Tedge."
        icon={Lock}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        schemaData={{
          serviceName: "Chaveiro e Fechaduras",
          serviceDescription:
            "Serviço de chaveiro 24h, troca de fechadura, troca de segredo e instalação de fechaduras digitais em Curitiba e RM.",
          serviceUrl: "https://www.mestredosservicos.com.br/fechaduras",
          serviceType: "Locksmith",
        }}
      />
    </>
  );
};

export default Fechaduras;