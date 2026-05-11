import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import PrecisoTecnicoBanner from "@/components/PrecisoTecnicoBanner";

const Informatica = () => {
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
        <title>Assistência Técnica em Informática Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Assistência técnica em informática em Curitiba e região. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
      </Helmet>
      <div className="container mx-auto px-4 pt-6">
        <PrecisoTecnicoBanner variant="informatica" />
      </div>
      <ServicePageTemplate
        title="TI & Informática"
        subtitle="Seu TI em boas mãos"
        description="Formatação, otimização, upgrades, manutenção de computadores e notebooks, redes Wi-Fi e suporte técnico."
        icon={Monitor}
        services={services}
        relatedLinks={relatedLinks}
        schemaData={{
          serviceName: "TI e Informática",
          serviceDescription: "Assistência técnica em informática em Curitiba e região. Formatação, upgrades, redes Wi-Fi, suporte técnico.",
          serviceUrl: "https://mestredosservicos.com.br/informatica",
          serviceType: "ComputerRepair"
        }}
      />
    </>
  );
};

export default Informatica;
