import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BusinessServiceEntry {
  to: string;
  label: string;
  description: string;
}

/**
 * Mapa de serviços empresariais: no máximo sete entradas, sem preço,
 * sem plano e sempre apontando para rota canônica existente.
 */
const BusinessServiceMap = ({ entries, className }: { entries: BusinessServiceEntry[]; className?: string }) => (
  <ul className={cn("grid grid-cols-1 md:grid-cols-2 gap-3", className)}>
    {entries.slice(0, 7).map((e) => (
      <li key={e.to}>
        <Link
          to={e.to}
          className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowRight className="h-4 w-4 mt-1 shrink-0 text-secondary" aria-hidden />
          <span>
            <span className="block font-semibold text-foreground group-hover:underline underline-offset-4">{e.label}</span>
            <span className="block text-sm text-muted-foreground">{e.description}</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export default BusinessServiceMap;
