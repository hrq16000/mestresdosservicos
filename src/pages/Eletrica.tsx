import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";
import CasesRelacionadosBlock from "@/components/CasesRelacionadosBlock";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const Eletrica = () => {
  const services = [
    "Instalações elétricas completas",
    "Troca e revisão de disjuntores",
    "Iluminação interna e externa",
    "Correção de falhas e riscos",
    "Quadros elétricos",
    "Laudos e vistoria elétrica",
    "Instalação de tomadas e interruptores",
    "Troca de fiação",
    "Instalação de ventiladores de teto",
    "Instalação de chuveiros elétricos",
    "Aterramento elétrico",
    "Manutenção preventiva",
  ];

  const rich = pillarContent["eletrica"];

  const relatedLinks = [
    { label: "FAQ - Eletricista", href: "/faq-eletrica" },
    { label: "Sobre Eletricista", href: "/sobre-eletrica" },
    { label: "Eletricista Curitiba", href: "/eletricista-curitiba" },
    { label: "Eletricista São José dos Pinhais", href: "/eletricista-sao-jose-dos-pinhais" },
    { label: "Eletricista Pinhais", href: "/eletricista-pinhais" },
    { label: "Eletricista Colombo", href: "/eletricista-colombo" },
  ];

  return (
    <>
      <Helmet>
        <title>Eletricista Residencial e Predial em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Eletricista residencial, predial e emergencial em Curitiba, São José dos Pinhais, Pinhais, Colombo e em todo o Brasil via rede de parceiros. Instalação, conserto, quadros elétricos Schneider/Siemens/WEG, disjuntores, laudos NR-10 e bairros nobres. Desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="eletricista curitiba, eletricista residencial, eletricista predial, instalação elétrica, quadro schneider, disjuntor siemens, weg, laudo nr-10, eletricista são josé dos pinhais, eletricista pinhais, eletricista emergência, eletricista brasil" />
        <meta property="og:title" content="Eletricista 24h em Curitiba e Brasil | Mestre dos Serviços" />
        <meta property="og:description" content="Instalações, quadros, laudos NR-10. Schneider, Siemens, WEG. Curitiba + parceiros nacionais. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Eletricista 24h em Curitiba e Brasil" />
        <meta name="twitter:description" content="Quadros, disjuntores, laudos. A partir de R$ 99,99." />
      </Helmet>
      <ServicePageTemplate
        title="Elétrica Profissional"
        subtitle="Segurança e qualidade em serviços elétricos"
        description="Instalações completas, reparos, manutenção e laudos elétricos com profissionais qualificados e equipamentos adequados."
        icon={Zap}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        extraSections={
          <>
            <LocalBusinessSchema
              name="Mestre dos Serviços — Elétrica"
              description="Eletricista NR-10 em Curitiba e RM. Serviço rápido a partir de R$ 149,99, visita técnica eletrônica R$ 299 (até 2h), emergência 24h a partir de R$ 400."
              city="Curitiba"
              url="https://www.mestredosservicos.com.br/eletrica"
              service="Eletricista Profissional"
            />
            <CasesRelacionadosBlock service="/eletrica" />
          </>
        }
        schemaData={{
          serviceName: "Eletricista Profissional",
          serviceDescription: "Serviços de elétrica profissional em Curitiba e região. Instalações, reparos, quadros elétricos e laudos.",
          serviceUrl: "https://www.mestredosservicos.com.br/eletrica",
          serviceType: "Electrician"
        }}
      />
    </>
  );
};

export default Eletrica;
