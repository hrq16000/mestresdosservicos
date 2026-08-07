import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ResponsibilityColumn {
  icon: LucideIcon;
  /** Quem responde por este bloco (cliente, técnico, fornecedor). */
  party: string;
  /** Frase curta que delimita o papel, sem promessa nem SLA. */
  scope: string;
  items: string[];
}

interface Props {
  columns: ResponsibilityColumn[];
  className?: string;
}

/**
 * Matriz de responsabilidades tripartida.
 * Renderiza como lista linear no mobile e em colunas no desktop, sem tabela,
 * para manter leitura sequencial em leitor de tela.
 */
const ResponsibilityMatrix = ({ columns, className }: Props) => (
  <div className={cn("grid gap-4 md:grid-cols-3", className)}>
    {columns.map((col) => {
      const Icon = col.icon;
      return (
        <article key={col.party} className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/15">
              <Icon className="h-4 w-4 text-secondary" aria-hidden />
            </span>
            <h3 className="font-semibold">{col.party}</h3>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">{col.scope}</p>
          <ul className="space-y-1.5 text-sm text-foreground">
            {col.items.map((i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="text-secondary">•</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </article>
      );
    })}
  </div>
);

export default ResponsibilityMatrix;
