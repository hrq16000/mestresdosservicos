import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  signals: string[];
  title?: string;
  className?: string;
}

/**
 * Bloco compacto de sinais de um sintoma. Apresenta indícios,
 * nunca diagnóstico confirmado.
 */
const ProblemSignals = ({ signals, title = "Sinais principais", className }: Props) => (
  <section className={cn("rounded-xl border border-border bg-card p-4 md:p-5", className)}>
    <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>
    <ul className="grid gap-2 sm:grid-cols-2">
      {signals.map((s) => (
        <li key={s} className="flex items-start gap-2 text-sm text-foreground/85">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-secondary" aria-hidden />
          <span>{s}</span>
        </li>
      ))}
    </ul>
    <p className="mt-3 text-xs text-muted-foreground">
      Sinais são indícios: a causa só é confirmada após diagnóstico técnico.
    </p>
  </section>
);

export default ProblemSignals;