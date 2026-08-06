import { Helmet } from "react-helmet-async";
import { Camera } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";
import CasesRelacionadosBlock from "@/components/CasesRelacionadosBlock";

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

  const rich = pillarContent["cftv"];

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
          content="Instalação e conserto de câmeras CFTV Intelbras, Hikvision, Giga e Vivotek, alarmes, interfonia, vídeo-porteiro e fechaduras digitais em Curitiba, São José dos Pinhais, Pinhais, Colombo e em todo o Brasil via rede de parceiros. Projetos para residências, empresas, condomínios e bairros nobres. Desde 1999. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="instalação cftv curitiba, câmeras intelbras, câmeras hikvision, giga security, vivotek, dahua, conserto alarmes intelbras, instalação interfonia hdl, vídeo porteiro intelbras, fechadura digital intelbras, cftv são josé dos pinhais, cftv condomínio, cftv brasil" />
        <meta property="og:title" content="CFTV Intelbras e Hikvision em Curitiba e Brasil | Mestre dos Serviços" />
        <meta property="og:description" content="Instalação e conserto de CFTV, alarmes e interfonia. Marcas Intelbras, Hikvision, Giga, HDL. Curitiba + parceiros em todo o Brasil. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CFTV Intelbras e Hikvision em Curitiba e Brasil" />
        <meta name="twitter:description" content="CFTV, alarmes, interfonia. Intelbras, Hikvision, Giga, HDL. A partir de R$ 99,99." />
      </Helmet>
      <ServicePageTemplate
        title="CFTV & Segurança Eletrônica"
        subtitle="Proteção completa para sua casa e empresa"
        description="Instalação de câmeras de segurança, DVR/NVR, acesso remoto, alarmes, fechaduras digitais e projetos completos."
        icon={Camera}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        extraSections={<CasesRelacionadosBlock service="/cftv" />}
        schemaData={{
          serviceName: "CFTV e Segurança Eletrônica",
          serviceDescription: "Instalação de câmeras de segurança e CFTV em Curitiba e região. DVR, NVR, alarmes, fechaduras digitais.",
          serviceUrl: "https://www.mestredosservicos.com.br/cftv",
          serviceType: "SecuritySystemInstallation"
        }}
      />
    </>
  );
};

export default CFTV;
