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
          content="Encanador e hidráulica em Curitiba, São José dos Pinhais, Pinhais, Colombo e em todo o Brasil via rede de parceiros. Conserto de vazamentos, desentupimento, instalação de louças Deca, Docol, Roca, chuveiros Lorenzetti e aquecedores Bosch/Rinnai. Bairros nobres atendidos. Desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="encanador curitiba, hidráulica curitiba, conserto vazamento, desentupimento, instalação aquecedor bosch, aquecedor rinnai, louça deca, metais docol, chuveiro lorenzetti, encanador são josé dos pinhais, encanador emergência, encanador brasil" />
        <meta property="og:title" content="Encanador 24h em Curitiba e Brasil | Mestre dos Serviços" />
        <meta property="og:description" content="Hidráulica, vazamentos, desentupimento e aquecedores Bosch/Rinnai. Curitiba + parceiros nacionais. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Encanador 24h em Curitiba e Brasil" />
        <meta name="twitter:description" content="Vazamentos, desentupimento, aquecedores. A partir de R$ 99,99." />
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
