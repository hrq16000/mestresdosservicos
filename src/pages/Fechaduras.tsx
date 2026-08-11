import { Helmet } from "react-helmet-async";
import { Lock } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";
import NeighborhoodWhatsAppCTA from "@/components/NeighborhoodWhatsAppCTA";
import ServiceTestimonials, { type ServiceReview } from "@/components/ServiceTestimonials";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const Fechaduras = () => {
  const services = [
    "Abertura de porta sem dano",
    "Troca de fechadura simples e tetra",
    "Troca de segredo (mesma fechadura)",
    "Instalação de fechadura digital biométrica",
    "Cópia de chave Pado, Stam, La Fonte",
    "Cópia de chave tetra registrada",
    "Reparo em fechadura emperrada",
    "Plantão chaveiro 24h",
    "Instalação de fechadura elétrica",
    "Configuração de app para fechadura digital (Yale, Tedge, Intelbras)",
    "Atendimento a condomínios",
    "Troca de cilindro Yale, Pado, Stam",
  ];

  const relatedLinks = [
    { label: "Marido de Aluguel", href: "/marido-de-aluguel" },
    { label: "CFTV e Segurança", href: "/cftv" },
    { label: "Alarmes Residenciais", href: "/alarmes-pilar" },
    { label: "Elétrica Profissional", href: "/eletrica" },
    { label: "Mestre dos Serviços em Curitiba", href: "/curitiba" },
    { label: "Atendimento em São José dos Pinhais", href: "/sao-jose-dos-pinhais" },
  ];

  const rich = pillarContent["fechaduras"];

  const bairros = [
    "Centro",
    "Batel",
    "Água Verde",
    "Portão",
    "Santa Felicidade",
    "Boa Vista",
    "Cajuru",
    "Boqueirão",
    "Xaxim",
    "Pinheirinho",
    "Bacacheri",
    "Bigorrilho",
  ];

  const reviews: ServiceReview[] = [
    {
      author: "Mariana R.",
      neighborhood: "Batel",
      city: "Curitiba",
      rating: 5,
      date: "2026-04-12",
      text: "Fiquei trancada para fora à noite. Em 25 minutos o chaveiro chegou e abriu a porta sem nenhum dano. Atendimento educado e preço justo.",
    },
    {
      author: "Eduardo L.",
      neighborhood: "São José dos Pinhais",
      city: "São José dos Pinhais",
      rating: 5,
      date: "2026-03-28",
      text: "Troquei a fechadura comum por uma digital biométrica Yale. Configuraram o app, ensinaram a família toda. Recomendo demais.",
    },
    {
      author: "Síndico — Edifício Solar",
      neighborhood: "Cabral",
      city: "Curitiba",
      rating: 5,
      date: "2026-02-14",
      text: "Atenderam emergência de portaria às 23h. Troca de segredo no mesmo dia e relatório por escrito para a assembleia. Profissionalismo total.",
    },
    {
      author: "Patrícia S.",
      neighborhood: "Pinhais",
      city: "Pinhais",
      rating: 5,
      date: "2026-01-30",
      text: "Fechadura tetra emperrada. Resolveram sem precisar trocar, só com manutenção e segredo novo. Honestidade no orçamento.",
    },
    {
      author: "Rafael M.",
      neighborhood: "Boqueirão",
      city: "Curitiba",
      rating: 4,
      date: "2026-05-05",
      text: "Instalação de fechadura elétrica no portão. Chegou no horário, instalação caprichada e teste com controle.",
    },
    {
      author: "Juliana T.",
      neighborhood: "Centro",
      city: "Curitiba",
      rating: 5,
      date: "2026-05-18",
      text: "Perdi as chaves do escritório. Em menos de 30 minutos abriram a porta e já fizeram cópia tetra. Salvaram meu dia.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Chaveiro 24h e Troca de Fechadura em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Chaveiro 24h em Curitiba e RM. Abertura sem dano, troca de fechadura, troca de segredo, instalação de fechadura digital biométrica Yale, Intelbras, Tedge. Atendimento a condomínios. A partir de R$ 99,99. WhatsApp (41) 99745-2053."
        />
        <meta
          name="keywords"
          content="chaveiro curitiba, chaveiro 24h, troca fechadura curitiba, fechadura digital, biometria, yale, intelbras, tedge, abertura porta travada, condominio"
        />
        <meta property="og:title" content="Chaveiro 24h e Fechaduras em Curitiba | Mestre dos Serviços" />
        <meta property="og:description" content="Abertura sem dano, troca de segredo, fechadura digital. Atendimento 24h em Curitiba e RM." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/fechaduras" />
      </Helmet>
      <ServicePageTemplate
        title="Fechaduras & Chaveiro 24h"
        subtitle="Abertura sem dano, troca e fechaduras digitais"
        description="Chaveiro técnico em Curitiba e RM com plantão 24h, abertura não-destrutiva, troca de segredo, fechaduras tetra e digitais Yale, Intelbras e Tedge."
        icon={Lock}
        services={services}
        relatedLinks={relatedLinks}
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
              name="Mestre dos Serviços — Chaveiro 24h"
              description="Chaveiro 24h em Curitiba e RM. Abertura sem dano, troca de fechadura e fechaduras digitais Yale, Intelbras e Tedge."
              city="Curitiba"
              url="https://www.mestredosservicos.com.br/fechaduras"
              service="Chaveiro e Fechaduras"
            />
            <NeighborhoodWhatsAppCTA
              service="Chaveiro e Fechaduras"
              city="Curitiba"
              neighborhoods={bairros}
              subtitle="Plantão 24h com tempo médio de até 30 minutos para abertura sem dano. Toque no seu bairro e fale com o chaveiro responsável."
            />
            <ServiceTestimonials
              service="Chaveiro e Fechaduras"
              reviews={reviews}
              pageUrl="https://www.mestredosservicos.com.br/fechaduras"
            />
          </>
        }
        schemaData={{
          serviceName: "Chaveiro e Fechaduras",
          serviceDescription:
            "Serviço de chaveiro 24h, troca de fechadura, troca de segredo e instalação de fechaduras digitais em Curitiba e RM.",
          serviceUrl: "https://www.mestredosservicos.com.br/fechaduras",
          serviceType: "Locksmith",
        }}
      />
    </>
  );
};

export default Fechaduras;