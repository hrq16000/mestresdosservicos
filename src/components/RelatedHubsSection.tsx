import { Link } from "@/lib/router-compat";
import { ArrowRight, Building2, Cpu, Wrench } from "lucide-react";
import { constructionCategories } from "@/data/constructionCategories";
import { electronicsCategories } from "@/data/electronicsCategories";
import { tecnicosCategories } from "@/data/tecnicosCategories";

/**
 * "Atendemos também em" — bloco de cross-linking entre hubs
 * (Construção, Eletrônicos, Técnicos) e bairros relacionados.
 * Usado para fortalecer relevância e distribuição de PageRank interno.
 */
interface Props {
  currentHub: "construcao" | "eletronicos" | "tecnicos";
  currentSlug?: string;
  bairro?: string;
  cidade?: string;
  bairros?: { slug: string; bairro: string; cidade: string }[];
}

const HUBS = [
  { id: "construcao",  base: "/construcao",  name: "Construção",  icon: Building2, data: constructionCategories },
  { id: "eletronicos", base: "/eletronicos", name: "Eletrônicos", icon: Cpu,       data: electronicsCategories },
  { id: "tecnicos",    base: "/tecnicos",    name: "Técnicos",    icon: Wrench,    data: tecnicosCategories },
] as const;

const RelatedHubsSection = ({ currentHub, currentSlug, bairro, cidade, bairros }: Props) => {
  const others = HUBS.filter((h) => h.id !== currentHub);

  // bairros relacionados (mesma cidade, exceto atual) — top 8
  const sameCity = (bairros ?? []).filter(
    (b) => b.cidade === cidade && b.slug !== bairro
  ).slice(0, 8);

  return (
    <section className="py-12 bg-background border-t border-border/40">
      <div className="container max-w-6xl space-y-10">
        <div>
          <h2 className="font-display text-xl md:text-2xl font-bold mb-1">
            Atendemos também em outras áreas
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Mestre dos Serviços é um one-stop shop em Curitiba e Região: explore os outros hubs.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {others.map((h) => {
              const Icon = h.icon;
              const sample = h.data.slice(0, 4);
              return (
                <div key={h.id} className="bg-muted/30 border border-border/50 rounded-2xl p-5">
                  <Link to={h.base} className="flex items-center gap-2 font-semibold text-foreground mb-3 hover:text-primary transition">
                    <Icon className="h-4 w-4 text-primary" /> {h.name}
                    <ArrowRight className="h-3 w-3 ml-auto" />
                  </Link>
                  <ul className="space-y-1.5">
                    {sample.map((c: any) => (
                      <li key={c.slug}>
                        <Link to={`${h.base}/${c.slug}`}
                          className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1">
                          <ArrowRight className="h-3 w-3 opacity-50" /> {c.serviceName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {sameCity.length > 0 && currentSlug && (
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold mb-1">
              Atendemos também nestes bairros de {cidade}
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Mesmo serviço, bairros vizinhos — clique para ver a página local.
            </p>
            <div className="flex flex-wrap gap-2">
              {sameCity.map((b) => (
                <Link key={b.slug}
                  to={`/${currentHub}/${currentSlug}/${b.slug}`}
                  className="text-xs md:text-sm bg-card border border-border/60 hover:border-primary/40 hover:bg-primary/5 rounded-full px-3 py-1 transition">
                  {b.bairro}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default RelatedHubsSection;