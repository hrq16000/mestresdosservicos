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
        <title>CFTV e Segurança Eletrônica Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Instalação de câmeras de segurança e CFTV em Curitiba e região. DVR, NVR, alarmes, fechaduras digitais. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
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
