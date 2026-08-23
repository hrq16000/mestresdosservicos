import { Link } from "@/lib/router-compat";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BusinessPillar {
  icon: LucideIcon;
  title: string;
  items: string[];
  to: string;
  linkLabel: string;
}

/**
 * Pilares operacionais do hub empresarial. Cada pilar conduz a uma rota real;
 * não descreve serviço novo, plano ou prioridade.
 */
const BusinessContinuityPillars = ({ pillars, className }: { pillars: BusinessPillar[]; className?: string }) => (
  <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-4", className)}>
    {pillars.map(({ icon: Icon, title, items, to, linkLabel }) => (
      <article key={title} className="rounded-xl border border-border bg-card p-5 shadow-card">
        <div className="w-10 h-10 mb-3 rounded-lg bg-secondary/15 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" aria-hidden />
        </div>
        <h3 className="font-semibold mb-2">{title}</h3>
        <ul className="space-y-1 mb-3">
          {items.map((i) => (
            <li key={i} className="text-sm text-muted-foreground">• {i}</li>
          ))}
        </ul>
        <Link to={to} className="text-sm text-primary underline underline-offset-4">
          {linkLabel}
        </Link>
      </article>
    ))}
  </div>
);

export default BusinessContinuityPillars;
