import { useParams } from "react-router-dom";
import { electronicsCategories } from "@/data/electronicsCategories";
import { constructionBairros } from "@/data/constructionBairros";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";
import { MapPin, Clock, Bike, ShieldCheck } from "lucide-react";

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
  const localTitle = `${cat.serviceName} em ${b.bairro} - ${b.cidade} | Orçamento grátis`;
  const localDesc = `${cat.serviceName} em ${b.bairro} (${b.cidade}): atendimento técnico rápido, peças de qualidade, garantia escrita e orçamento sem compromisso pelo WhatsApp.`;
  const localMeta = `${cat.serviceName} em ${b.bairro}, ${b.cidade}: técnico próximo, orçamento grátis pelo WhatsApp e garantia de 90 dias em peça e mão de obra.`;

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

  // Intro bairro-específica única (evita conteúdo duplicado e fortalece SEO local)
  const cityHash = (b.cidade + b.bairro).split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const variantA = `Em ${b.bairro}, atendemos com técnicos próximos para ${cat.serviceName.toLowerCase()} sem que você precise sair de casa. Avaliamos a peça com diagnóstico transparente, indicamos a melhor solução em custo-benefício e finalizamos o reparo com garantia escrita.`;
  const variantB = `Moradores e empresas de ${b.bairro} (${b.cidade}) já contam com nosso atendimento de ${cat.serviceName.toLowerCase()}. Buscamos o equipamento, fazemos o serviço em bancada equipada e devolvemos pronto, com peças de qualidade e suporte pós-reparo.`;
  const introText = cityHash % 2 === 0 ? variantA : variantB;

  const introSection = (
    <section className="py-10 bg-background border-t border-border/40">
      <div className="container max-w-4xl">
        <div className="bg-muted/40 border border-border/50 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-3">
            <MapPin className="h-4 w-4" /> Atendimento local em {b.bairro}, {b.cidade}
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold mb-3">
            {cat.serviceName} próximo a você em {b.bairro}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
            {introText}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="flex items-start gap-2">
              <Bike className="h-4 w-4 text-primary mt-0.5" />
              <span className="text-foreground">Atendimento em {b.bairro} e bairros vizinhos de {b.cidade}.</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="h-4 w-4 text-primary mt-0.5" />
              <span className="text-foreground">Diagnóstico inicial pelo WhatsApp em poucos minutos.</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 text-primary mt-0.5" />
              <span className="text-foreground">Garantia escrita de 90 dias em peça e mão de obra.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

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
      extraSection={introSection}
    />
  );
};

export default EletronicosCategoriaBairro;
