import { Helmet } from "@/lib/helmet-compat";
import { Lock } from "lucide-react";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { pillarContent } from "@/data/pillarServices";
import NeighborhoodWhatsAppCTA from "@/components/NeighborhoodWhatsAppCTA";
import ServiceTestimonials, { type ServiceReview } from "@/components/ServiceTestimonials";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

const Fechaduras = () => {
  const services = [
    "Instalação de fechadura eletrônica (mão de obra)",
    "Troca de fechadura simples e tetra",
    "Instalação de fechadura digital biométrica",
    "Configuração de app para fechadura digital (Yale, Tedge, Intelbras)",
    "Reparo em fechadura emperrada",
    "Troca de cilindro Yale, Pado, Stam",
    "Instalação de fechadura elétrica",
    "Atendimento a condomínios",
    "Encaminhamento a parceiro chaveiro para chave e abertura de porta",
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
        <title>Fechaduras e Fechadura Eletrônica em Curitiba | Mestre dos Serviços</title>
        <meta
          name="description"
          content="Instalação e troca de fechaduras em Curitiba e RM. Fechadura eletrônica a partir de R$ 300 (mão de obra), fechaduras tetra e digitais Yale, Intelbras e Tedge. Chave e abertura de porta com parceiros chaveiros. WhatsApp."
        />
        <meta
          name="keywords"
          content="fechadura curitiba, troca de fechadura, fechadura eletrônica, fechadura digital, biometria, yale, intelbras, tedge, parceiro chaveiro, condominio"
        />
        <meta property="og:title" content="Fechaduras e Fechadura Eletrônica em Curitiba | Mestre dos Serviços" />
        <meta property="og:description" content="Instalação e troca de fechaduras. Fechadura eletrônica a partir de R$ 300 (mão de obra). Chave e abertura com parceiros chaveiros." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mestredosservicos.com.br/fechaduras" />
      </Helmet>
      <ServicePageTemplate
        title="Fechaduras e Fechadura Eletrônica"
        subtitle="Instalação, troca e fechaduras digitais — chave com parceiro"
        description="Instalação e troca de fechaduras em Curitiba e RM: fechadura eletrônica a partir de R$ 300 somente mão de obra, fechaduras tetra e digitais Yale, Intelbras e Tedge. Para chave e abertura de porta, encaminhamos a parceiros chaveiros."
        icon={Lock}
        services={services}
        relatedLinks={relatedLinks}
        longIntro={rich.longIntro}
        howToSteps={rich.howToSteps}
        included={rich.included}
        notIncluded={rich.notIncluded}
        priceTable={rich.priceTable}
        faqs={rich.faqs}
        extraSections={
          <>
            <LocalBusinessSchema
              name="Mestre dos Serviços — Fechaduras"
              description="Instalação e troca de fechaduras em Curitiba e RM, com fechadura eletrônica a partir de R$ 300 (mão de obra). Chave e abertura de porta com parceiros chaveiros."
              city="Curitiba"
              url="https://www.mestredosservicos.com.br/fechaduras"
              service="Chaveiro e Fechaduras"
            />
            <NeighborhoodWhatsAppCTA
              service="Chaveiro e Fechaduras"
              city="Curitiba"
              neighborhoods={bairros}
              subtitle="Fechadura eletrônica a partir de R$ 300 (mão de obra), sem atendimento emergencial. Toque no seu bairro e fale com a gente."
            />
            <ServiceTestimonials
              service="Chaveiro e Fechaduras"
              reviews={reviews}
              pageUrl="https://www.mestredosservicos.com.br/fechaduras"
            />
          </>
        }
        schemaData={{
          serviceName: "Fechaduras e Fechadura Eletrônica",
          serviceDescription:
            "Instalação e troca de fechaduras em Curitiba e RM, com fechadura eletrônica a partir de R$ 300 (mão de obra). Chave e abertura de porta via parceiros chaveiros.",
          serviceUrl: "https://www.mestredosservicos.com.br/fechaduras",
          serviceType: "HomeAndConstructionBusiness",
        }}
      />
    </>
  );
};

export default Fechaduras;