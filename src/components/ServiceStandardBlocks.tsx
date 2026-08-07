import { Check, X, Clock, Wrench, Plus, Info, CalendarClock } from "lucide-react";

export interface ServiceStandardBlocksProps {
  /** Valor inicial formatado. Ex.: "R$ 99,99". */
  valorInicial: string;
  /** Tempo estimado. Ex.: "até 30 min". */
  tempoEstimado: string;
  incluso: string[];
  naoIncluso: string[];
  acrescimos: string[];
  /** Observações e limitações operacionais. */
  observacoes?: string[];
  /** Regra de visita técnica / orçamento personalizado. */
  regraVisita?: string;
  /** Âncora do bloco de agendamento na página (default: #agendamento). */
  agendamentoHref?: string;
  id?: string;
}

const List = ({
  items,
  tone,
}: {
  items: string[];
  tone: "ok" | "no" | "plus" | "info";
}) => {
  const Icon = tone === "ok" ? Check : tone === "no" ? X : tone === "plus" ? Plus : Info;
  const color =
    tone === "ok"
      ? "text-primary"
      : tone === "no"
        ? "text-destructive"
        : tone === "plus"
          ? "text-secondary"
          : "text-muted-foreground";
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-sm text-muted-foreground">
          <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${color}`} aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
};

/**
 * Bloco padrão obrigatório das páginas de serviço:
 * valor inicial, tempo estimado, incluso / não incluso, acréscimos,
 * observações e limitações, regra de visita técnica e CTA de agendamento.
 *
 * Mantém a mesma linguagem visual do restante do site (tokens semânticos),
 * para padronizar páginas novas sem alterar a aparência das existentes.
 */
const ServiceStandardBlocks = ({
  valorInicial,
  tempoEstimado,
  incluso,
  naoIncluso,
  acrescimos,
  observacoes,
  regraVisita,
  agendamentoHref = "#agendamento",
  id = "escopo",
}: ServiceStandardBlocksProps) => (
  <section id={id} className="py-10 md:py-14" aria-labelledby={`${id}-title`}>
    <div className="container mx-auto px-4">
      <h2 id={`${id}-title`} className="font-display text-2xl md:text-3xl font-bold mb-6">
        Valor, prazo e escopo do serviço
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Wrench className="h-4 w-4 text-primary" aria-hidden="true" /> Valor inicial
          </div>
          <p className="mt-1 text-2xl font-display font-bold">{valorInicial}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Abatido do reparo quando o orçamento é aprovado.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> Tempo estimado
          </div>
          <p className="mt-1 text-2xl font-display font-bold">{tempoEstimado}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Prazos maiores dependem de peça e são informados por escrito.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold mb-3">O que está incluso</h3>
          <List items={incluso} tone="ok" />
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold mb-3">O que não está incluso</h3>
          <List items={naoIncluso} tone="no" />
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold mb-3">Acréscimos possíveis</h3>
          <List items={acrescimos} tone="plus" />
        </div>
        {observacoes && observacoes.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="font-semibold mb-3">Observações e limitações</h3>
            <List items={observacoes} tone="info" />
          </div>
        )}
      </div>

      {regraVisita && (
        <p className="mt-6 text-sm text-muted-foreground rounded-xl border border-border bg-muted/40 p-4">
          <strong className="text-foreground">Visita técnica / orçamento personalizado:</strong>{" "}
          {regraVisita}
        </p>
      )}

      <a
        href={agendamentoHref}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        data-no-quiz="true"
      >
        <CalendarClock className="h-4 w-4" aria-hidden="true" /> Ir para o agendamento
      </a>
    </div>
  </section>
);

export default ServiceStandardBlocks;
