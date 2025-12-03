import { Helmet } from "react-helmet-async";
import { Monitor } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";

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

  return (
    <>
      <Helmet>
        <title>Assistência Técnica em Informática Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Assistência técnica em informática em Curitiba e região. Formatação, upgrades, redes Wi-Fi, suporte técnico. A partir de R$ 99,99. Ligue: (41) 9745-2053"
        />
      </Helmet>
      <ServicePageTemplate
        title="TI & Informática"
        subtitle="Seu TI em boas mãos"
        description="Formatação, otimização, upgrades, manutenção de computadores e notebooks, redes Wi-Fi e suporte técnico."
        icon={Monitor}
        services={services}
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
