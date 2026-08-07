import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EligibilityItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Props {
  items: EligibilityItem[];
  className?: string;
}

/**
 * Indicadores de elegibilidade: condições que precisam existir para que
 * a modalidade seja aplicável. Não descreve plano, prazo nem cobertura.
 */
const EligibilityIndicators = ({ items, className }: Props) => (
  <ul className={cn("grid gap-4 sm:grid-cols-2", className)}>
    {items.map((item) => {
      const Icon = item.icon;
      return (
        <li key={item.title} className="rounded-xl border border-border bg-card p-5">
          <div className="mb-2 flex items-center gap-2">
            <Icon className="h-4 w-4 shrink-0 text-secondary" aria-hidden />
            <h3 className="font-semibold">{item.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </li>
      );
    })}
  </ul>
);

export default EligibilityIndicators;
