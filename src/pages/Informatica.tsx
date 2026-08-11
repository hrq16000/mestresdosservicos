import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import InformaticaClusterLinks from "@/components/InformaticaClusterLinks";
import { pillarContent } from "@/data/pillarServices";

const Informatica = () => {
  const rich = pillarContent["informatica"];
  const services = [
    "Formatação e otimização",
    "Limpeza de computadores",
    "Upgrades (RAM, SSD etc.)",
    "Manutenção de computadores",
    "Manutenção de notebooks",
    "Configuração de redes Wi-Fi",
    "Cabeamento estruturado",
    "Instalação de programas",
    "Recuperação de arquivos",
    "Suporte remoto",
    "Suporte presencial",
    "Backup de dados",
  ];

  const relatedLinks = [
    { label: "Guia Técnico de Informática", href: "/guia-tecnico-informatica" },
    { label: "FAQ - Informática", href: "/faq-informatica" },
    { label: "Sobre Informática", href: "/sobre-informatica" },
    { label: "Formatação de Computador", href: "/formatacao-computador" },
    { label: "Manutenção de Notebook", href: "/manutencao-notebook" },
    { label: "Suporte Técnico", href: "/suporte-tecnico" },
    { label: "Configuração de Rede Wi-Fi", href: "/rede-wifi" },
    { label: "Backup de Dados", href: "/backup-dados" },
    { label: "Recuperação de Dados", href: "/recuperacao-dados" },
    { label: "Limpeza de Vírus", href: "/limpeza-virus" },
    { label: "Upgrade de Hardware", href: "/upgrade-hardware" },
    { label: "Informática Curitiba", href: "/informatica-curitiba" },
    { label: "Informática São José dos Pinhais", href: "/informatica-sao-jose-dos-pinhais" },
    { label: "Informática Pinhais", href: "/informatica-pinhais" },
    { label: "Informática Colombo", href: "/informatica-colombo" },
    { label: "Informática Araucária", href: "/informatica-araucaria" },
    { label: "Informática Campo Largo", href: "/informatica-campo-largo" },
  ];

  return (
    <>
      <Helmet>
        <title>Assistência Técnica em Informática em Curitiba e Brasil | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Assistência técnica em informática em Curitiba, região metropolitana e em todo o Brasil via rede de parceiros. Formatação, upgrades SSD/RAM (Kingston, Crucial, Samsung), redes Wi-Fi (TP-Link, Intelbras, Asus), suporte para Dell, Lenovo, Acer, HP, Apple. A partir de R$ 99,99. WhatsApp: (41) 99745-2053."
        />
        <meta name="keywords" content="assistência técnica informática curitiba, formatação notebook, upgrade ssd kingston, ssd samsung, memória crucial, roteador tp-link, intelbras, asus, dell, lenovo, hp, acer, apple, suporte técnico brasil" />
        <meta property="og:title" content="Assistência Técnica em Informática | Curitiba e Brasil" />
        <meta property="og:description" content="Formatação, upgrades, redes Wi-Fi. Dell, Lenovo, HP, Apple, Intelbras, TP-Link. A partir de R$ 99,99." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Assistência Técnica em Informática" />
        <meta name="twitter:description" content="Curitiba + Brasil via parceiros. A partir de R$ 99,99." />
      </Helmet>
      <ServicePageTemplate
        title="TI & Informática"
        subtitle="Seu TI em boas mãos"
        description="Formatação, otimização, upgrades, manutenção de computadores e notebooks, redes Wi-Fi e suporte técnico."
        icon={Monitor}
        services={services}
        relatedLinks={relatedLinks}
        midSlot={<PrecisoTecnicoBanner variant="informatica" />}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        aggregateRating={rich.aggregateRating}
        extraSections={
          <>
            <LocalBusinessSchema
              name="Mestre dos Serviços — TI e Informática"
              description="Assistência técnica de informática em Curitiba e RM. Avulso R$ 99,99/30min, pacote 2h R$ 299, diagnóstico com coleta a partir de R$ 360."
              city="Curitiba"
              url="https://www.mestredosservicos.com.br/informatica"
              service="TI e Informática"
            />
            <InformaticaClusterLinks currentPath="/informatica" limit={9} />
          </>
        }
        schemaData={{
          serviceName: "TI e Informática",
          serviceDescription: "Assistência técnica em informática em Curitiba e região. Formatação, upgrades, redes Wi-Fi, suporte técnico.",
          serviceUrl: "https://www.mestredosservicos.com.br/informatica",
          serviceType: "ComputerRepair"
        }}
      />
    </>
  );
};

export default Informatica;
