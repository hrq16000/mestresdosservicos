import { Link, useParams } from "@/lib/router-compat";
import { tecnicosCategories } from "@/data/tecnicosCategories";
import ConstructionPageTemplate, { HubConfig } from "@/components/ConstructionPageTemplate";
import NotFound from "./NotFound";
import { constructionBairros } from "@/data/constructionBairros";
import { MapPin, Award, ShieldCheck, GraduationCap } from "lucide-react";

const hub: HubConfig = {
  name: "Técnicos",
  basePath: "/tecnicos",
  related: tecnicosCategories.map((c) => ({
    slug: c.slug, serviceName: c.serviceName, heroImage: c.heroImage,
  })),
};

const TecnicosCategoria = () => {
  const { slug } = useParams<{ slug: string }>();
  const cat = tecnicosCategories.find((c) => c.slug === slug);
  if (!cat) return <NotFound />;
  const cwb = constructionBairros.filter((b) => b.cidade === "Curitiba");
  const sjp = constructionBairros.filter((b) => b.cidade === "São José dos Pinhais");

  const outrosTecnicos = tecnicosCategories.filter((c) => c.slug !== cat.slug);

  const certs = [
    { icon: ShieldCheck, label: "NR-10 / NR-35 quando aplicável" },
    { icon: GraduationCap, label: "Profissionais com formação técnica (SENAI / cursos livres)" },
    { icon: Award, label: "Garantia escrita de 90 dias em peça e mão de obra" },
  ];

  const especialidadesSection = (
    <section className="py-12 bg-background border-t border-border/40">
      <div className="container max-w-5xl">
        <h2 className="font-display text-xl md:text-2xl font-bold mb-6 text-center">
          Especialidades e certificações de {cat.serviceName}
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {certs.map((c, i) => {
            const Icon = c.icon;
            return (
              <div key={i} className="bg-muted/40 border border-border/50 rounded-2xl p-4 flex items-start gap-3">
                <Icon className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-sm text-foreground">{c.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const bairrosSection = (
    <section className="py-12 bg-muted/40 border-t border-border/40">
      <div className="container max-w-5xl">
        <h2 className="font-display text-xl md:text-2xl font-bold mb-2 text-center">
          {cat.serviceName} por bairro
        </h2>
        <p className="text-center text-sm text-muted-foreground mb-6">
          Atendimento em Curitiba e São José dos Pinhais
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          {[{ city: "Curitiba", list: cwb }, { city: "São José dos Pinhais", list: sjp }].map((g) => (
            <div key={g.city}>
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> {g.city}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.list.map((b) => (
                  <Link key={b.slug} to={`/tecnicos/${cat.slug}/${b.slug}`}
                    className="text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition">
                    {b.bairro}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const atendemosTambemSection = (
    <section className="py-12 bg-background border-t border-border/40">
      <div className="container max-w-5xl">
        <h2 className="font-display text-xl md:text-2xl font-bold mb-2 text-center">
          Atendemos também em
        </h2>
        <p className="text-center text-sm text-muted-foreground mb-6">
          Outras especialidades técnicas em Curitiba e Região
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            to="/tecnicos"
            className="text-xs md:text-sm bg-primary/10 text-primary border border-primary/30 hover:bg-primary/15 rounded-full px-3 py-1 transition"
          >
            Todos os técnicos
          </Link>
          {outrosTecnicos.map((o) => (
            <Link
              key={o.slug}
              to={`/tecnicos/${o.slug}`}
              className="text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition"
            >
              {o.serviceName}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <ConstructionPageTemplate
      title={cat.title} h1={cat.h1} subtitle={cat.subtitle}
      description={cat.description}
      slug={`/tecnicos/${cat.slug}`}
      heroImage={cat.heroImage} galleryImages={cat.galleryImages}
      services={cat.services} faqs={cat.faqs}
      serviceName={cat.serviceName} metaDescription={cat.metaDescription}
      currentSlug={cat.slug} hub={hub}
      extraSection={<>{especialidadesSection}{bairrosSection}{atendemosTambemSection}</>}
    />
  );
};

export default TecnicosCategoria;
