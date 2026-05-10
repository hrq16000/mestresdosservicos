import { useParams } from "react-router-dom";
import { tecnicosCategories } from "@/data/tecnicosCategories";
import { constructionBairros } from "@/data/constructionBairros";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import LocalTrustSections from "@/components/LocalTrustSections";
import NotFound from "./NotFound";
import { MapPin, Clock, Bike, ShieldCheck } from "lucide-react";

const hub: HubConfig = {
  name: "Técnicos", basePath: "/tecnicos",
  related: tecnicosCategories.map((c) => ({
    slug: c.slug, serviceName: c.serviceName, heroImage: c.heroImage,
  })),
};

const TecnicosCategoriaBairro = () => {
  const { slug, bairroSlug } = useParams<{ slug: string; bairroSlug: string }>();
  const cat = tecnicosCategories.find((c) => c.slug === slug);
  const b = constructionBairros.find((x) => x.slug === bairroSlug);
  if (!cat || !b) return <NotFound />;

  const localTitle = `${cat.serviceName} em ${b.bairro} - ${b.cidade} | Mestre dos Serviços`;
  const localH1 = `${cat.serviceName} em ${b.bairro}, ${b.cidade}`;
  const localDesc = `${cat.serviceName} em ${b.bairro} (${b.cidade}): atendimento técnico rápido, peças de qualidade, garantia escrita e orçamento sem compromisso pelo WhatsApp.`;
  const localMeta = `${cat.serviceName} em ${b.bairro} - ${b.cidade}. Atendimento técnico rápido, peças de qualidade e garantia. WhatsApp.`;

  const localFaqs = [
    { q: `Vocês atendem em ${b.bairro}, ${b.cidade}?`, a: `Sim, ${b.bairro} é uma das regiões em que o serviço de ${cat.serviceName.toLowerCase()} é atendido com prioridade.` },
    { q: `Qual o prazo de atendimento em ${b.bairro}?`, a: `Conforme a agenda, conseguimos atender em ${b.bairro} no mesmo dia ou em até 24h. Confirmamos pelo WhatsApp (41) 99745-2053.` },
    { q: `O orçamento em ${b.bairro} tem custo?`, a: `Avaliação inicial pelo WhatsApp é gratuita. Diagnósticos técnicos podem ter custo simbólico abatido se o serviço for aprovado.` },
    ...cat.faqs,
  ];

  const cityHash = (b.cidade + b.bairro).split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const variantA = `Em ${b.bairro}, nosso ${cat.serviceName.toLowerCase()} chega rápido para resolver com diagnóstico transparente, indicar a melhor solução em custo-benefício e finalizar o serviço com garantia escrita.`;
  const variantB = `Para moradores e empresas de ${b.bairro} (${b.cidade}), oferecemos ${cat.serviceName.toLowerCase()} com agendamento ágil, peças de qualidade e suporte pós-atendimento.`;
  const introText = cityHash % 2 === 0 ? variantA : variantB;

  const introSection = (
    <>
    <section className="py-10 bg-background border-t border-border/40">
      <div className="container max-w-4xl">
        <div className="bg-muted/40 border border-border/50 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 text-primary text-sm font-semibold mb-3">
            <MapPin className="h-4 w-4" /> Atendimento local em {b.bairro}, {b.cidade}
          </div>
          <h2 className="font-display text-xl md:text-2xl font-bold mb-3">
            {cat.serviceName} próximo a você em {b.bairro}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">{introText}</p>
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
    <LocalTrustSections
      serviceName={cat.serviceName}
      categoriaSlug={cat.slug}
      bairro={b.bairro}
      cidade={b.cidade}
      bairroSlug={b.slug}
    />
    </>
  );

  return (
    <ConstructionPageTemplate
      title={localTitle} h1={localH1} subtitle={cat.subtitle} description={localDesc}
      slug={`/tecnicos/${cat.slug}/${b.slug}`}
      heroImage={cat.heroImage} galleryImages={cat.galleryImages}
      services={cat.services} faqs={localFaqs}
      serviceName={cat.serviceName} metaDescription={localMeta}
      cidade={b.cidade} bairro={b.bairro}
      currentSlug={cat.slug} hub={hub} extraSection={introSection}
    />
  );
};

export default TecnicosCategoriaBairro;
