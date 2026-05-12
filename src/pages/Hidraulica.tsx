import { Helmet } from "react-helmet-async";
import { Droplets } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const Hidraulica = () => {
  const services = [
    "Conserto de vazamentos",
    "Instalação de louças sanitárias",
    "Instalação de metais",
    "Troca de chuveiros",
    "Instalação e reparo de pias",
    "Troca de torneiras",
    "Reparos emergenciais",
    "Adequações hidráulicas",
    "Desentupimento",
    "Instalação de aquecedores",
    "Troca de sifões",
    "Reparo de caixas d'água",
  ];

  const relatedLinks = [
    { label: "FAQ - Encanador", href: "/faq-hidraulica" },
    { label: "Sobre Encanador", href: "/sobre-hidraulica" },
    { label: "Encanador Curitiba", href: "/encanador-curitiba" },
    { label: "Encanador São José dos Pinhais", href: "/encanador-sao-jose-dos-pinhais" },
    { label: "Encanador Pinhais", href: "/encanador-pinhais" },
    { label: "Encanador Colombo", href: "/encanador-colombo" },
  ];

  return (
    <>
      <Helmet>
        <title>Encanador 24h e Hidráulica em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Encanador e serviços de hidráulica em Curitiba, São José dos Pinhais, Pinhais, Colombo e região. Conserto de vazamentos, desentupimento, instalação de louças, chuveiros e aquecedores. Especialistas desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="encanador curitiba, hidráulica curitiba, conserto vazamento, desentupimento, instalação aquecedor, encanador são josé dos pinhais, encanador emergência" />
      </Helmet>
      <ServicePageTemplate
        title="Hidráulica & Reparos"
        subtitle="Soluções completas em hidráulica"
        description="Conserto de vazamentos, instalação de louças e metais, chuveiros, pias, torneiras e reparos emergenciais."
        icon={Droplets}
        services={services}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "Encanador / Hidráulica",
          serviceDescription: "Serviços de hidráulica em Curitiba e região. Vazamentos, instalação de louças, chuveiros, torneiras.",
          serviceUrl: "https://mestredosservicos.com.br/hidraulica",
          serviceType: "Plumber"
        }}
      />
    </>
  );
};

export default Hidraulica;
