import { useState } from "react";
import { AlertCircle, CalendarDays, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { invokeFunction } from "@/lib/invokeFunction";
import type { WeeklySummaryItem, WeeklySummaryResponse } from "@/lib/weeklySummary";

const SummaryList = ({ title, items }: { title: string; items: WeeklySummaryItem[] }) => (
  <div className="min-w-0 rounded-lg border border-border bg-muted/20 p-4">
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item.label} className="flex items-start justify-between gap-3 text-sm">
          <span className="min-w-0 break-words text-muted-foreground">{item.label}</span>
          <strong className="shrink-0 tabular-nums text-foreground">{item.total}</strong>
        </li>
      ))}
    </ul>
  </div>
);

export default function WeeklyRequestsSummary() {
  const [result, setResult] = useState<WeeklySummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    setLoading(true);
    setError(null);
    const { data, error: invokeError } = await invokeFunction<WeeklySummaryResponse>("weekly-summary", { body: {} });
    if (invokeError || !data) {
      setError("Não foi possível gerar o resumo agora. Tente novamente em alguns instantes.");
      setLoading(false);
      return;
    }
    setResult(data);
    setLoading(false);
  };

  return (
    <section aria-labelledby="weekly-summary-title" className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 id="weekly-summary-title" className="text-lg font-semibold text-foreground">Resumo semanal com IA</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Novas solicitações desde segunda-feira, agrupadas sem nomes, telefones ou descrições.
            </p>
          </div>
        </div>
        <Button type="button" variant="outline" onClick={generate} disabled={loading} className="min-h-11 gap-2">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : result ? <RefreshCw className="h-4 w-4" /> : <CalendarDays className="h-4 w-4" />}
          {loading ? "Gerando…" : result ? "Atualizar resumo" : "Gerar resumo"}
        </Button>
      </div>

      <div aria-live="polite" className="mt-5">
        {loading && <p className="text-sm text-muted-foreground">Analisando os totais desta semana…</p>}
        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <span>{error}</span>
          </div>
        )}
        {!loading && !error && !result && (
          <p className="text-sm text-muted-foreground">Clique em “Gerar resumo” para produzir a leitura desta semana.</p>
        )}
        {!loading && result && (
          <div className="space-y-5">
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm leading-relaxed text-foreground">{result.overview}</p>
              {result.priorities.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {result.priorities.map((priority) => <li key={priority}>{priority}</li>)}
                </ul>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span><strong className="text-foreground">{result.total}</strong> nova{result.total === 1 ? "" : "s"} {result.total === 1 ? "solicitação" : "solicitações"} nesta semana</span>
            </div>

            {result.total > 0 && (
              <div className="grid gap-3 md:grid-cols-3">
                <SummaryList title="Por categoria" items={result.categories} />
                <SummaryList title="Por urgência" items={result.urgencies} />
                <SummaryList title="Por cidade" items={result.cities} />
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Gerado em {new Date(result.generatedAt).toLocaleString("pt-BR")}. A interpretação é apoio à operação; os totais vêm das solicitações registradas.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
