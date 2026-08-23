import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Download, Trophy } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Row = {
  created_at: string;
  path: string;
  event_type: string;
  funnel_stage: string | null;
  attribution_channel: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  cta_location: string | null;
  metadata: Record<string, unknown> | null;
};

type Agg = {
  key: string;
  popupOpens: number;
  whatsappClicks: number;
  calls: number;
  submits: number;
  total: number;
  conversionRate: number;
  /** Etapa 1 → 2: popup abriu → clicou no WhatsApp */
  rateOpenToClick: number;
  /** Etapa 2 → 3: clicou no WhatsApp → envio da triagem ou ligação */
  rateClickToAction: number;
};

const PERIODS = [
  { id: "7", label: "7 dias" },
  { id: "30", label: "30 dias" },
  { id: "90", label: "90 dias" },
] as const;

const isCall = (r: Row) => (r.metadata as { channel?: string } | null)?.channel === "call";

const emptyAgg = (key: string): Agg => ({
  key,
  popupOpens: 0,
  whatsappClicks: 0,
  calls: 0,
  submits: 0,
  total: 0,
  conversionRate: 0,
  rateOpenToClick: 0,
  rateClickToAction: 0,
});

const aggregate = (rows: Row[], keyOf: (r: Row) => string): Agg[] => {
  const map = new Map<string, Agg>();
  for (const r of rows) {
    const key = keyOf(r) || "(não informado)";
    const a = map.get(key) ?? emptyAgg(key);
    if (r.event_type === "wa_funnel_open") a.popupOpens += 1;
    else if (r.event_type === "wa_funnel_submit") a.submits += 1;
    else if (r.event_type === "wa_click") {
      if (isCall(r)) a.calls += 1;
      else a.whatsappClicks += 1;
    }
    a.total += 1;
    map.set(key, a);
  }
  return [...map.values()]
    .map((a) => ({
      ...a,
      conversionRate: a.popupOpens > 0 ? (a.submits / a.popupOpens) * 100 : 0,
      rateOpenToClick: a.popupOpens > 0 ? ((a.whatsappClicks + a.calls) / a.popupOpens) * 100 : 0,
      rateClickToAction:
        a.whatsappClicks + a.calls > 0 ? ((a.submits + a.calls) / (a.whatsappClicks + a.calls)) * 100 : 0,
    }))
    .sort((a, b) => b.submits - a.submits || b.total - a.total);
};

const toCsv = (rows: Agg[], label: string) =>
  [
    `${label},aberturas_popup,cliques_whatsapp,chamadas,envios,total,popup_para_clique_%,clique_para_acao_%,taxa_conversao_total_%`,
    ...rows.map((r) =>
      [
        `"${r.key.replace(/"/g, '""')}"`,
        r.popupOpens,
        r.whatsappClicks,
        r.calls,
        r.submits,
        r.total,
        r.rateOpenToClick.toFixed(1),
        r.rateClickToAction.toFixed(1),
        r.conversionRate.toFixed(1),
      ].join(","),
    ),
  ].join("\n");

const AggTable = ({ rows, label, highlight }: { rows: Agg[]; label: string; highlight?: boolean }) => {
  const best = highlight
    ? rows
        .filter((r) => r.popupOpens >= 5)
        .slice()
        .sort((a, b) => b.conversionRate - a.conversionRate)
        .slice(0, 3)
        .map((r) => r.key)
    : [];
  if (rows.length === 0)
    return <p className="text-sm text-muted-foreground py-6 text-center">Sem eventos no período selecionado.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-muted-foreground border-b border-border">
            <th className="py-2 pr-3">{label}</th>
            <th className="py-2 px-2 text-right">Popup</th>
            <th className="py-2 px-2 text-right">WhatsApp</th>
            <th className="py-2 px-2 text-right">Chamadas</th>
            <th className="py-2 px-2 text-right">Envios</th>
            <th className="py-2 px-2 text-right" title="Popup abriu → clicou no WhatsApp/ligação">
              Popup → clique
            </th>
            <th className="py-2 px-2 text-right" title="Clicou → enviou triagem ou ligou">
              Clique → ação
            </th>
            <th className="py-2 pl-2 text-right">Conversão total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className="border-b border-border/50">
              <td className="py-2 pr-3 font-medium break-all">
                <span className="inline-flex items-center gap-2">
                  {r.key}
                  {best.includes(r.key) && (
                    <Badge variant="secondary" className="gap-1">
                      <Trophy className="h-3 w-3" aria-hidden="true" /> Melhor conversão
                    </Badge>
                  )}
                </span>
              </td>
              <td className="py-2 px-2 text-right tabular-nums">{r.popupOpens}</td>
              <td className="py-2 px-2 text-right tabular-nums">{r.whatsappClicks}</td>
              <td className="py-2 px-2 text-right tabular-nums">{r.calls}</td>
              <td className="py-2 px-2 text-right tabular-nums">{r.submits}</td>
              <td className="py-2 px-2 text-right tabular-nums">{r.rateOpenToClick.toFixed(1)}%</td>
              <td className="py-2 px-2 text-right tabular-nums">{r.rateClickToAction.toFixed(1)}%</td>
              <td className="py-2 pl-2 text-right tabular-nums">{r.conversionRate.toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const AnalyticsConversaoPanel = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [period, setPeriod] = useState<(typeof PERIODS)[number]["id"]>("30");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const since = new Date(Date.now() - Number(period) * 86_400_000).toISOString();
    void supabase
      .from("click_events")
      .select(
        "created_at,path,event_type,funnel_stage,attribution_channel,utm_source,utm_medium,utm_campaign,cta_location,metadata",
      )
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(5000)
      .then(({ data, error: err }) => {
        if (!active) return;
        if (err) setError(err.message);
        else {
          setError(null);
          setRows((data ?? []) as unknown as Row[]);
        }
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period, tick]);

  const byPage = useMemo(() => aggregate(rows, (r) => r.path), [rows]);
  const byOrigin = useMemo(() => aggregate(rows, (r) => r.attribution_channel || "direto"), [rows]);
  const byUtm = useMemo(
    () =>
      aggregate(rows, (r) =>
        [r.utm_source || "sem-source", r.utm_medium || "sem-medium", r.utm_campaign || "sem-campanha"].join(" / "),
      ),
    [rows],
  );
  const byCta = useMemo(() => aggregate(rows, (r) => r.cta_location || "(sem posição)"), [rows]);

  const totals = useMemo(() => {
    const t = aggregate(rows, () => "total")[0];
    return t ?? emptyAgg("total");
  }, [rows]);

  const download = (data: Agg[], name: string, label: string) => {
    const blob = new Blob([toCsv(data, label)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${name}-${period}d.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <main id="main-content" className="container max-w-6xl py-8 space-y-6">
      <Helmet>
        <title>Analytics de conversão | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Analytics de conversão</h1>
          <p className="text-sm text-muted-foreground">
            Aberturas do popup de triagem, cliques no WhatsApp e chamadas — por página, origem e UTM.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {PERIODS.map((p) => (
            <Button
              key={p.id}
              size="sm"
              variant={period === p.id ? "default" : "outline"}
              onClick={() => setPeriod(p.id)}
            >
              {p.label}
            </Button>
          ))}
          <Button size="sm" variant="outline" onClick={() => setTick((t) => t + 1)} aria-label="Atualizar dados">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {error && <p className="text-sm text-destructive">Erro ao carregar eventos: {error}</p>}
      {loading && <p className="text-sm text-muted-foreground">Carregando eventos…</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Aberturas do popup", value: totals.popupOpens },
          { label: "Cliques no WhatsApp", value: totals.whatsappClicks },
          { label: "Chamadas", value: totals.calls },
          { label: "Envios da triagem", value: totals.submits },
        ].map((k) => (
          <Card key={k.label}>
            <CardContent className="pt-6">
              <p className="text-xs text-muted-foreground">{k.label}</p>
              <p className="text-2xl font-bold tabular-nums">{k.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Consolidado</CardTitle>
          <Button size="sm" variant="outline" onClick={() => download(byPage, "conversao-por-pagina", "pagina")}>
            <Download className="h-4 w-4 mr-1" /> CSV por página
          </Button>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="pagina">
            <TabsList>
              <TabsTrigger value="pagina">Por página</TabsTrigger>
              <TabsTrigger value="origem">Por origem</TabsTrigger>
              <TabsTrigger value="utm">Por UTM</TabsTrigger>
              <TabsTrigger value="cta">Por posição do CTA</TabsTrigger>
            </TabsList>
            <TabsContent value="pagina" className="pt-4">
              <AggTable rows={byPage} label="Página" highlight />
            </TabsContent>
            <TabsContent value="origem" className="pt-4">
              <AggTable rows={byOrigin} label="Origem" />
            </TabsContent>
            <TabsContent value="utm" className="pt-4">
              <AggTable rows={byUtm} label="source / medium / campanha" />
            </TabsContent>
            <TabsContent value="cta" className="pt-4">
              <AggTable rows={byCta} label="Posição do CTA" />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
};

export default AnalyticsConversaoPanel;
