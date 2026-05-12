import { Helmet } from "react-helmet-async";
import { Zap } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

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
          content="Eletricista residencial, predial e emergencial em Curitiba, São José dos Pinhais, Pinhais, Colombo e região. Instalação, conserto, quadros elétricos e laudos. Atendimento desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="eletricista curitiba, eletricista residencial, eletricista predial, instalação elétrica, conserto elétrico, eletricista são josé dos pinhais, eletricista pinhais, eletricista emergência" />
      </Helmet>
      <ServicePageTemplate
        title="Elétrica Profissional"
        subtitle="Segurança e qualidade em serviços elétricos"
        description="Instalações completas, reparos, manutenção e laudos elétricos com profissionais qualificados e equipamentos adequados."
        icon={Zap}
        services={services}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "Eletricista Profissional",
          serviceDescription: "Serviços de elétrica profissional em Curitiba e região. Instalações, reparos, quadros elétricos e laudos.",
          serviceUrl: "https://mestredosservicos.com.br/eletrica",
          serviceType: "Electrician"
        }}
      />
    </>
  );
};

export default Eletrica;
