import { Helmet } from "react-helmet-async";
import { PhoneCall } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";

const Interfones = () => {
  const services = [
    "Instalação de interfone residencial (apartamento e casa)",
    "Troca de monofone com chiado, eco ou microfonia",
    "Conserto de interfone sem áudio ou sem acionar portão",
    "Instalação e reparo de videoporteiro (interfone com vídeo)",
    "Migração para interfone IP com aplicativo no celular",
    "Reparo de central coletiva de condomínio (HDL Centrix, Intelbras TDMI)",
    "Reprogramação de prefixo, senha e nome no display",
    "Troca de fechadura eletromagnética e fecho elétrico do portão",
    "Reparo de fiação rompida, oxidada ou queimada por raio",
    "Instalação de fonte estabilizada e no-break para central",
    "Integração de interfone com câmera CFTV no hall",
    "Manutenção preventiva mensal para condomínios",
    "Plantão 24h para portão que não abre",
    "Atendimento Intelbras, HDL, Amelco, Thevear, Lider, Maxcom, Khronos, Agcom",
    "Atendimento em Curitiba, São José dos Pinhais, Pinhais, Colombo, Araucária e Campo Largo",
  ];

  const relatedLinks = [
    { label: "Alarmes e segurança eletrônica", href: "/alarmes-pilar" },
    { label: "CFTV e câmeras de segurança", href: "/cftv" },
    { label: "Elétrica profissional", href: "/eletrica" },
    { label: "Fechaduras e travas", href: "/fechaduras" },
    { label: "Marido de aluguel", href: "/marido-de-aluguel" },
    { label: "Atendimento em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
    { label: "Atendimento em Pinhais", href: "/pinhais" },
  ];

  const rich = pillarContent["interfones"];

  return (
    <>
      <Helmet>
        <title>Interfones em Curitiba: Instalação, Conserto e Manutenção | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Instalação e conserto de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h. WhatsApp (41) 99745-2053."
        />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/interfones" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Interfones em Curitiba: Instalação, Conserto e Manutenção" />
        <meta property="og:description" content="Conserto e instalação de interfones em Curitiba e RM: residencial, condomínio, videoporteiro e IP. Intelbras, HDL, Amelco, Thevear. Plantão 24h." />
        <link rel="canonical" href="https://www.mestredosservicos.com.br/interfones" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.mestredosservicos.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://www.mestredosservicos.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Interfones", item: "https://www.mestredosservicos.com.br/interfones" },
          ],
        })}</script>
      </Helmet>
      <ServicePageTemplate
        title="Interfones: Instalação, Conserto e Manutenção em Curitiba"
        subtitle="Residencial, condomínio, videoporteiro e IP — Intelbras, HDL, Amelco e mais"
        description="Conserto de interfone chiando, sem áudio, com portão travado ou central queimada. Instalação de videoporteiro e migração para sistema IP com app no celular. Atendimento em Curitiba e Região Metropolitana, com plantão 24h."
        icon={PhoneCall}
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
          serviceName: "Interfones",
          serviceDescription:
            "Instalação, conserto, manutenção e modernização de interfones residenciais, condominiais, videoporteiros e sistemas IP em Curitiba e Região Metropolitana.",
          serviceUrl: "https://www.mestredosservicos.com.br/interfones",
          serviceType: "HomeAndConstructionBusiness",
        }}
      />
    </>
  );
};

export default Interfones;
