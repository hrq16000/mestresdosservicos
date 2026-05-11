import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";

const AssistenciaTecnica = () => {
  const services = [
    "Conserto de geladeira",
    "Conserto de máquina de lavar",
    "Conserto de micro-ondas",
    "Conserto de fogão e cooktop",
    "Conserto de ar-condicionado",
    "Conserto de TV (LED, LCD, Smart)",
    "Conserto de som e home theater",
    "Conserto de aspirador de pó",
    "Conserto de liquidificador e batedeira",
    "Conserto de furadeira e parafusadeira",
    "Conserto de serra elétrica",
    "Conserto de lixadeira e esmerilhadeira",
    "Manutenção preventiva",
    "Diagnóstico de defeitos",
  ];

  const benefits = [
    "Linha branca: geladeira, freezer, máquina de lavar, secadora, fogão",
    "Linha marrom: TV, som, DVD, home theater, videogame",
    "Eletrodomésticos: micro-ondas, aspirador, liquidificador, batedeira",
    "Ferramentas: furadeira, serra, lixadeira, parafusadeira, esmerilhadeira",
    "Diagnóstico preciso antes do conserto",
    "Peças originais e de qualidade",
    "Garantia no serviço executado",
    "Atendimento residencial e comercial",
  ];

  const relatedLinks = [
    { label: "FAQ - Assistência Técnica", href: "/faq-assistencia-tecnica" },
    { label: "Sobre Assistência Técnica", href: "/sobre-assistencia-tecnica" },
    { label: "Conserto de Geladeira", href: "/conserto-geladeira" },
    { label: "Conserto de Máquina de Lavar", href: "/conserto-maquina-de-lavar" },
    { label: "Conserto de TV", href: "/conserto-tv" },
    { label: "Conserto de Ar-Condicionado", href: "/conserto-ar-condicionado" },
    { label: "Assistência Técnica Curitiba", href: "/assistencia-tecnica-curitiba" },
    { label: "Assistência Técnica São José dos Pinhais", href: "/assistencia-tecnica-sao-jose-dos-pinhais" },
    { label: "Assistência Técnica Pinhais", href: "/assistencia-tecnica-pinhais" },
    { label: "Assistência Técnica Colombo", href: "/assistencia-tecnica-colombo" },
    { label: "Assistência Técnica Araucária", href: "/assistencia-tecnica-araucaria" },
    { label: "Assistência Técnica Campo Largo", href: "/assistencia-tecnica-campo-largo" },
  ];

  return (
    <>
      <Helmet>
        <title>Assistência Técnica Curitiba | Conserto de Eletrodomésticos | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
        <link rel="canonical" href="https://mestredosservicos.com.br/assistencia-tecnica" />
      </Helmet>
      <div className="container mx-auto px-4 pt-6">
        <PrecisoTecnicoBanner variant="default" />
      </div>
      <ServicePageTemplate
        title="Assistência Técnica"
        subtitle="Conserto de eletrodomésticos, eletrônicos e ferramentas"
        description="Assistência técnica especializada para linha branca (geladeira, máquina de lavar), linha marrom (TV, som), eletrodomésticos e conserto de ferramentas elétricas."
        icon={Settings}
        services={services}
        benefits={benefits}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "Assistência Técnica",
          serviceDescription: "Assistência técnica em Curitiba e região. Conserto de eletrodomésticos, linha branca, linha marrom, eletrônicos e ferramentas.",
          serviceUrl: "https://mestredosservicos.com.br/assistencia-tecnica",
          serviceType: "ApplianceRepair"
        }}
      />
    </>
  );
};

export default AssistenciaTecnica;
