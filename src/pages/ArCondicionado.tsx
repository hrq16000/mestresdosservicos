import { Helmet } from "react-helmet-async";
import { AirVent } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";

const ArCondicionado = () => {
  const services = [
    "Instalação de split hi-wall 9.000 a 30.000 BTU",
    "Instalação de multi-split (2+ evaporadoras)",
    "Instalação de piso-teto e cassete comercial",
    "Higienização química completa (Anvisa RE-09/2003)",
    "Recarga de gás R-32 e R-410A",
    "Conserto de placa, capacitor e motor ventilador",
    "Atendimento em garantia LG, Samsung, Midea",
    "Desinstalação para mudança com vácuo",
    "Manutenção preventiva semestral",
    "Diagnóstico em domicílio",
    "Projeto e instalação para condomínio",
    "Plantão de emergência",
  ];
  const relatedLinks = [
    { label: "Conserto de Ar-Condicionado por equipamento", href: "/conserto-ar-condicionado" },
    { label: "Elétrica Profissional", href: "/eletrica" },
    { label: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { label: "Atendimento em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
    { label: "Atendimento em Pinhais", href: "/pinhais" },
  ];
  const rich = pillarContent["ar-condicionado"];
  return (
    <>
      <Helmet>
        <title>Instalação e Manutenção de Ar-Condicionado em Curitiba | Mestre dos Serviços</title>
        <meta name="description" content="Instalação, higienização, recarga de gás e conserto de ar-condicionado split, multi-split e piso-teto em Curitiba e RM. LG, Samsung, Midea, Daikin, Fujitsu. WhatsApp (41) 99745-2053." />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/ar-condicionado" />
      </Helmet>
      <ServicePageTemplate
        title="Ar-Condicionado: Instalação, Manutenção e Conserto"
        subtitle="Splits, multi-splits e piso-teto com garantia"
        description="Instalação completa com vácuo, teste de pressão e comissionamento. Higienização química anual e atendimento em garantia das principais marcas."
        icon={AirVent}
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
          serviceName: "Ar-Condicionado",
          serviceDescription: "Instalação, manutenção e conserto de ar-condicionado split, multi-split e piso-teto em Curitiba e RM.",
          serviceUrl: "https://www.mestredosservicos.com.br/ar-condicionado",
          serviceType: "HVACBusiness",
        }}
      />
    </>
  );
};

export default ArCondicionado;