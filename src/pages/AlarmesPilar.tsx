import { Helmet } from "react-helmet-async";
import { Bell } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";

const AlarmesPilar = () => {
  const services = [
    "Instalação de alarmes Intelbras (AMT, ANM, AMT-Connect)",
    "Instalação de alarmes JFL (Active 8/20/32)",
    "Sensores infravermelho IVP e magnéticos",
    "Sirenes internas e externas",
    "Comunicador GPRS, Wi-Fi e IP",
    "Integração com app no celular",
    "Monitoramento 24h opcional",
    "Configuração de partições e usuários",
    "Manutenção e troca de bateria",
    "Projetos para residências, comércio e condomínios",
    "Integração com CFTV e cerca elétrica",
    "Atendimento em Curitiba e RM",
  ];
  const relatedLinks = [
    { label: "CFTV e Câmeras", href: "/cftv" },
    { label: "Elétrica Profissional", href: "/eletrica" },
    { label: "Fechaduras Eletrônicas", href: "/fechaduras" },
    { label: "Atendimento em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
    { label: "Atendimento em Pinhais", href: "/pinhais" },
  ];
  const rich = pillarContent["alarmes"];
  return (
    <>
      <Helmet>
        <title>Alarmes Residenciais e Comerciais em Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Instalação de alarmes Intelbras e JFL em Curitiba e RM: sensores, sirenes, app no celular e monitoramento 24h. Residências, comércio e condomínios. WhatsApp (41) 99745-2053." />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/alarmes-pilar" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Alarmes Residenciais e Comerciais em Curitiba" />
        <meta property="og:description" content="Instalação de alarmes Intelbras e JFL em Curitiba e RM: sensores, sirenes, app no celular e monitoramento 24h." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/alarmes-pilar" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Alarmes", item: "https://www.mestredosservicos.com.br/alarmes-pilar" },
          ],
        })}</script>
      </Helmet>
      <ServicePageTemplate
        title="Alarmes: Segurança Eletrônica em Curitiba"
        subtitle="Intelbras e JFL com app no celular e monitoramento 24h"
        description="Sistemas de alarme residenciais, comerciais e para condomínios em Curitiba e RM, com técnicos certificados e integração com CFTV."
        icon={Bell}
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
          serviceName: "Alarmes e Segurança Eletrônica",
          serviceDescription: "Instalação de alarmes Intelbras e JFL, sensores, sirenes e monitoramento em Curitiba e RM.",
          serviceUrl: "https://www.mestredosservicos.com.br/alarmes-pilar",
          serviceType: "SecurityService",
        }}
      />
    </>
  );
};

export default AlarmesPilar;