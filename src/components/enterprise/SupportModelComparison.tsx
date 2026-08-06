import { cn } from "@/lib/utils";

export interface SupportModel {
  title: string;
  summary: string;
  items: string[];
}

interface Props {
  models: [SupportModel, SupportModel];
  /** Linha de decisão exibida abaixo da comparação. */
  note: string;
  className?: string;
}

/**
 * Comparação avulso × recorrente. Cards no mobile, grid pareado no desktop.
 * Não expõe plano, mensalidade, SLA ou promessa de suporte ilimitado.
 */
const SupportModelComparison = ({ models, note, className }: Props) => (
  <div className={cn("space-y-4", className)}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {models.map((m) => (
        <article key={m.title} className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-semibold text-lg mb-1">{m.title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{m.summary}</p>
          <ul className="space-y-1.5">
            {m.items.map((i) => (
              <li key={i} className="text-sm text-muted-foreground">• {i}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <p className="rounded-xl border border-secondary/40 bg-secondary/10 p-4 text-sm text-foreground">{note}</p>
  </div>
);

export default SupportModelComparison;
