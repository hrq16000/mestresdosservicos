import { Helmet } from "react-helmet-async";
import { Settings } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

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
      <ServicePageTemplate
        title="Assistência Técnica"
        subtitle="Conserto de eletrodomésticos, eletrônicos e ferramentas"
        description="Assistência técnica especializada para linha branca (geladeira, máquina de lavar), linha marrom (TV, som), eletrodomésticos e conserto de ferramentas elétricas."
        icon={Settings}
        services={services}
        benefits={benefits}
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
