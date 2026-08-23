import { Link } from "@/lib/router-compat";
import { ArrowRight, Camera, MapPin, ShieldCheck } from "lucide-react";
import { getCasesByService, type ServiceRoute } from "@/data/casesByService";

interface Props {
  service: ServiceRoute;
  /** Título customizado opcional. */
  title?: string;
  /** Máximo de cases exibidos (padrão 3). */
  limit?: number;
}

/**
 * Bloco "Cases relacionados" exibido nas páginas de serviço
 * para fechar o loop SEO entre páginas-pai (ex: /eletrica)
 * e os cases B2B (antes/depois) que envolveram aquele serviço.
 */
const CasesRelacionadosBlock = ({ service, title, limit = 3 }: Props) => {
  const cases = getCasesByService(service).slice(0, limit);
  if (!cases.length) return null;

  return (
    <section className="py-12 bg-muted/30">
      <div className="container max-w-5xl">
        <header className="flex items-center justify-between flex-wrap gap-3 mb-5">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-secondary" />
            <h2 className="font-display text-xl md:text-2xl font-bold text-foreground">
              {title ?? "Cases reais envolvendo este serviço"}
            </h2>
          </div>
          <Link
            to="/cases-b2b"
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            Ver todos os cases <ArrowRight className="h-4 w-4" />
          </Link>
        </header>

        <div className="grid md:grid-cols-3 gap-4">
          {cases.map((c) => (
            <article
              key={c.slug}
              className="rounded-xl border border-border/60 bg-card p-5 hover:shadow-md transition"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/65 mb-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {c.bairro}, {c.cidade}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> {c.garantiaAnos} anos
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-1 leading-snug">
                <Link
                  to={`/facilities/cases/${c.slug}`}
                  className="hover:text-primary"
                >
                  {c.titulo}
                </Link>
              </h3>
              <p className="text-sm text-foreground/70 line-clamp-3">{c.resumo}</p>
              <Link
                to={`/facilities/cases/${c.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Ver case completo <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CasesRelacionadosBlock;