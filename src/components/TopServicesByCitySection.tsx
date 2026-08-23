import { Link } from "@/lib/router-compat";
import { Zap, Wrench, PaintBucket, Hammer, Monitor, Camera, Armchair } from "lucide-react";

const SERVICES = [
  { key: "eletricista", label: "Eletricista", icon: Zap },
  { key: "encanador", label: "Encanador", icon: Wrench },
  { key: "pintor", label: "Pintor", icon: PaintBucket },
  { key: "marido-de-aluguel", label: "Marido de Aluguel", icon: Hammer },
  { key: "informatica", label: "Informática", icon: Monitor },
  { key: "cftv", label: "CFTV", icon: Camera },
  { key: "montagem-moveis", label: "Montagem de Móveis", icon: Armchair },
];

const CITIES = [
  { name: "Curitiba", slug: "curitiba" },
  { name: "São José dos Pinhais", slug: "sao-jose-dos-pinhais" },
  { name: "Pinhais", slug: "pinhais" },
  { name: "Colombo", slug: "colombo" },
  { name: "Araucária", slug: "araucaria" },
  { name: "Campo Largo", slug: "campo-largo" },
];

const TopServicesByCitySection = () => {
  return (
    <section
      id="servicos-por-cidade"
      className="py-12 md:py-16 bg-background scroll-mt-20"
      aria-labelledby="servicos-cidade-heading"
    >
      <div className="container">
        <div className="text-center mb-10">
          <span className="inline-block bg-secondary/20 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Serviços × Bairros
          </span>
          <h2
            id="servicos-cidade-heading"
            className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3"
          >
            Serviços profissionais em Curitiba e São José dos Pinhais
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Encontre o profissional ideal para seu bairro. Cobertura completa em
            Curitiba, RM e parceiros em todo o Brasil.
          </p>
        </div>

        <div className="space-y-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.key}
                className="rounded-2xl border border-border/60 bg-card p-5 md:p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/20 rounded-xl p-2.5">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-foreground">
                    {service.label} por cidade
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CITIES.map((city) => (
                    <Link
                      key={`${service.key}-${city.slug}`}
                      to={`/${service.key}-${city.slug}`}
                      className="text-sm bg-muted hover:bg-secondary/20 hover:text-primary text-foreground px-3 py-1.5 rounded-lg border border-border/40 transition-colors"
                    >
                      {service.label} {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/servicos"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold underline underline-offset-4"
          >
            Ver todos os serviços e bairros atendidos →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopServicesByCitySection;