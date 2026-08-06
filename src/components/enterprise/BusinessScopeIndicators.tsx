import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ScopeIndicator {
  icon: LucideIcon;
  label: string;
}

/** Indicadores de escopo da página de serviço empresarial — sem números inventados. */
const BusinessScopeIndicators = ({
  indicators,
  tone = "default",
  className,
}: {
  indicators: ScopeIndicator[];
  tone?: "default" | "onDark";
  className?: string;
}) => (
  <ul aria-label="Indicadores de escopo" className={cn("grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-sm", className)}>
    {indicators.map(({ icon: Icon, label }) => (
      <li
        key={label}
        className={cn(
          "flex items-start gap-2 rounded-lg border px-3 py-2",
          tone === "onDark"
            ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
            : "border-border bg-muted/40 text-foreground",
        )}
      >
        <Icon className="h-4 w-4 mt-0.5 shrink-0 text-secondary" aria-hidden />
        <span className="leading-snug">{label}</span>
      </li>
    ))}
  </ul>
);

export default BusinessScopeIndicators;
