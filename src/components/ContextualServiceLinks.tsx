import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";

export interface ContextualLink {
  to: string;
  anchor: string;
  hint?: string;
}

interface Props {
  title?: string;
  links: ContextualLink[];
}

/**
 * Bloco discreto de links internos contextuais com âncoras variadas.
 * Reforça rastreabilidade e distribuição de relevância entre páginas de serviço.
 */
const ContextualServiceLinks = ({ title = "Veja também", links }: Props) => {
  if (!links.length) return null;
  return (
    <section className="py-10 border-t border-border/40 bg-muted/30">
      <div className="container max-w-5xl">
        <h2 className="font-display text-lg md:text-xl font-semibold mb-4">{title}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.to + l.anchor}>
              <Link
                to={l.to}
                className="group flex items-start gap-2 rounded-md border border-border/60 bg-card p-3 text-sm transition-colors hover:border-primary/50"
              >
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                <span>
                  <span className="font-medium text-foreground">{l.anchor}</span>
                  {l.hint && <span className="block text-muted-foreground">{l.hint}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContextualServiceLinks;
