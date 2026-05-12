import { Helmet } from "react-helmet-async";
import { Camera } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const CFTV = () => {
  const services = [
    "Instalação de câmeras de segurança",
    "Configuração de DVR / NVR",
    "Acesso remoto via smartphone",
    "Manutenção em sistemas antigos",
    "Monitoramento via aplicativo",
    "Instalação de alarmes",
    "Fechaduras digitais",
    "Vídeo-porteiro",
    "Projetos completos para residências",
    "Projetos para empresas",
    "Projetos para condomínios",
    "Cercas elétricas",
  ];

  const relatedLinks = [
    { label: "FAQ - CFTV", href: "/faq-cftv" },
    { label: "Sobre CFTV", href: "/sobre-cftv" },
    { label: "CFTV Curitiba", href: "/cftv-curitiba" },
    { label: "CFTV São José dos Pinhais", href: "/cftv-sao-jose-dos-pinhais" },
    { label: "CFTV Pinhais", href: "/cftv-pinhais" },
    { label: "CFTV Colombo", href: "/cftv-colombo" },
  ];

  return (
    <>
      <Helmet>
        <title>Instalação de CFTV, Alarmes e Interfonia em Curitiba e Região | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Instalação e conserto de câmeras CFTV, alarmes, interfonia, vídeo-porteiro e fechaduras digitais em Curitiba, São José dos Pinhais, Pinhais e Colombo. Projetos para residências, empresas e condomínios. Atendimento técnico desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="instalação cftv curitiba, câmeras de segurança, conserto alarmes, instalação interfonia, vídeo porteiro, fechadura digital, cftv são josé dos pinhais, cftv condomínio" />
      </Helmet>
      <ServicePageTemplate
        title="CFTV & Segurança Eletrônica"
        subtitle="Proteção completa para sua casa e empresa"
        description="Instalação de câmeras de segurança, DVR/NVR, acesso remoto, alarmes, fechaduras digitais e projetos completos."
        icon={Camera}
        services={services}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "CFTV e Segurança Eletrônica",
          serviceDescription: "Instalação de câmeras de segurança e CFTV em Curitiba e região. DVR, NVR, alarmes, fechaduras digitais.",
          serviceUrl: "https://mestredosservicos.com.br/cftv",
          serviceType: "SecuritySystemInstallation"
        }}
      />
    </>
  );
};

export default CFTV;
