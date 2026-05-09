import { useParams } from "react-router-dom";
import { electronicsCategories } from "@/data/electronicsCategories";
import { constructionBairros } from "@/data/constructionBairros";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";

const hub: HubConfig = {
  name: "Conserto de Eletrônicos",
  basePath: "/eletronicos",
  related: electronicsCategories.map((c) => ({
    slug: c.slug,
    serviceName: c.serviceName,
    heroImage: c.heroImage,
  })),
};

const EletronicosCategoriaBairro = () => {
  const { slug, bairroSlug } = useParams<{ slug: string; bairroSlug: string }>();
  const cat = electronicsCategories.find((c) => c.slug === slug);
  const b = constructionBairros.find((x) => x.slug === bairroSlug);
  if (!cat || !b) return <NotFound />;

  const localH1 = `${cat.serviceName} em ${b.bairro}, ${b.cidade}`;
  const localTitle = `${cat.serviceName} em ${b.bairro} - ${b.cidade} | Mestre dos Serviços`;
  const localDesc = `${cat.serviceName} em ${b.bairro} (${b.cidade}): atendimento técnico rápido, peças de qualidade, garantia escrita e orçamento sem compromisso pelo WhatsApp.`;
  const localMeta = `${cat.serviceName} em ${b.bairro} - ${b.cidade}. Diagnóstico técnico, peças de qualidade e garantia. Atendimento rápido pelo WhatsApp.`;

  // Bairro-specific FAQ + base FAQs (avoids thin/duplicate content)
  const localFaqs = [
    {
      q: `Vocês atendem em ${b.bairro}, ${b.cidade}?`,
      a: `Sim, atendemos ${b.bairro} e bairros vizinhos em ${b.cidade}. O serviço pode ser feito em domicílio (quando aplicável) ou na nossa bancada com retirada/entrega combinada.`,
    },
    {
      q: `Quanto tempo para o técnico chegar em ${b.bairro}?`,
      a: `Conforme a agenda, o atendimento em ${b.bairro} costuma ocorrer no mesmo dia ou no dia seguinte. Confirme pelo WhatsApp (41) 99745-2053.`,
    },
    {
      q: `O orçamento em ${b.bairro} tem custo?`,
      a: `Avaliação inicial pelo WhatsApp é gratuita. Diagnósticos técnicos em bancada podem ter custo simbólico, abatido se o serviço for aprovado.`,
    },
    ...cat.faqs,
  ];

  return (
    <ConstructionPageTemplate
      title={localTitle}
      h1={localH1}
      subtitle={cat.subtitle}
      description={localDesc}
      slug={`/eletronicos/${cat.slug}/${b.slug}`}
      heroImage={cat.heroImage}
      galleryImages={cat.galleryImages}
      services={cat.services}
      faqs={localFaqs}
      serviceName={cat.serviceName}
      metaDescription={localMeta}
      cidade={b.cidade}
      bairro={b.bairro}
      currentSlug={cat.slug}
      hub={hub}
    />
  );
};

export default EletronicosCategoriaBairro;
