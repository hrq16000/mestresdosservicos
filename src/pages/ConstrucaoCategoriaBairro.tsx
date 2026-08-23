import { useParams } from "@/lib/router-compat";
import { constructionCategories } from "@/data/constructionCategories";
import { constructionBairros } from "@/data/constructionBairros";
import ConstructionPageTemplate from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";

const ConstrucaoCategoriaBairro = () => {
  const { slug, bairro } = useParams<{ slug: string; bairro: string }>();
  const cat = constructionCategories.find((c) => c.slug === slug);
  const b = constructionBairros.find((x) => x.slug === bairro);
  if (!cat || !b) return <NotFound />;

  const localH1 = `${cat.serviceName} no ${b.bairro}, ${b.cidade}`;
  const localTitle = `${cat.serviceName} ${b.bairro} ${b.cidade} | Mestre dos Serviços`;
  const localDesc = `${cat.serviceName} no bairro ${b.bairro}, ${b.cidade}: orçamento rápido pelo WhatsApp, equipe local, atendimento em domicílio com garantia. ${cat.metaDescription.slice(0, 100)}`;
  const localSubtitle = `Atendimento técnico no bairro ${b.bairro} e adjacências em ${b.cidade}.`;
  const localDescription = `Equipe de ${cat.serviceName.toLowerCase()} atendendo ${b.bairro} e bairros vizinhos em ${b.cidade}. ${cat.description}`;

  return (
    <ConstructionPageTemplate
      title={localTitle}
      h1={localH1}
      subtitle={localSubtitle}
      description={localDescription}
      slug={`/construcao/${cat.slug}/${b.slug}`}
      heroImage={cat.heroImage}
      galleryImages={cat.galleryImages}
      services={cat.services}
      faqs={[
        {
          q: `Vocês atendem no bairro ${b.bairro} em ${b.cidade}?`,
          a: `Sim. Temos cobertura direta no ${b.bairro} e bairros próximos de ${b.cidade}, com deslocamento rápido e orçamento sem compromisso pelo WhatsApp.`,
        },
        {
          q: `Quanto custa o serviço de ${cat.serviceName.toLowerCase()} no ${b.bairro}?`,
          a: `O orçamento é gratuito. Trabalhos curtos começam em R$ 99,99 (até 30 min). Para obras maiores, fechamos o valor após visita técnica no ${b.bairro}.`,
        },
        ...cat.faqs,
      ]}
      serviceName={cat.serviceName}
      metaDescription={localDesc}
      cidade={b.cidade}
      bairro={b.bairro}
      currentSlug={cat.slug}
    />
  );
};

export default ConstrucaoCategoriaBairro;