import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, RefreshCw, Trash2, AlertTriangle, Settings2 } from "lucide-react";
import { getVitals, clearVitals, type VitalRecord } from "@/lib/webVitals";
import { supabase } from "@/integrations/supabase/client";

type Agg = {
  route: string;
  lcpAvg: number;
  lcpP75: number;
  clsAvg: number;
  clsP75: number;
  samples: number;
  worst: VitalRecord["rating"];
};

const percentile = (xs: number[], p: number) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * p))];
};
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

const ratingForRoute = (lcp: number, cls: number, lcpLimit: number, clsLimit: number): VitalRecord["rating"] => {
  if (lcp > lcpLimit * 1.6 || cls > clsLimit * 2.5) return "poor";
  if (lcp > lcpLimit || cls > clsLimit) return "needs-improvement";
  return "good";
};

const ratingClass = (r: VitalRecord["rating"]) =>
  r === "good"
    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
    : r === "needs-improvement"
      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
      : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";

type Settings = { lcpLimit: number; clsLimit: number; percentile: 0.75 | 0.9; days: number };
const SETTINGS_KEY = "wv_alert_settings_v1";
const defaultSettings: Settings = { lcpLimit: 2500, clsLimit: 0.1, percentile: 0.75, days: 14 };

const WebVitalsPanel = () => {
  const [records, setRecords] = useState<VitalRecord[]>([]);
  const [source, setSource] = useState<"supabase" | "local">("supabase");
  const [loading, setLoading] = useState(false);
  const [tick, setTick] = useState(0);
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return { ...defaultSettings, ...JSON.parse(raw) };
    } catch { /* ignore */ }
    return defaultSettings;
  });

  const updateSettings = (patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const since = new Date(Date.now() - settings.days * 24 * 3600 * 1000).toISOString();
      const { data, error } = await supabase
        .from("web_vitals")
        .select("route,metric,value,rating,created_at")
        .gte("created_at", since)
        .order("created_at", { ascending: false })
        .limit(5000);
      if (!alive) return;
      if (!error && data) {
        setSource("supabase");
        setRecords(
          data.map((r) => ({
            route: r.route,
            metric: r.metric as VitalRecord["metric"],
            value: Number(r.value),
            rating: r.rating as VitalRecord["rating"],
            ts: new Date(r.created_at as string).getTime(),
          })),
        );
      } else {
        setSource("local");
        setRecords(getVitals());
      }
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [tick, settings.days]);

  const agg: Agg[] = useMemo(() => {
    const byRoute = new Map<string, VitalRecord[]>();
    for (const r of records) {
      // Foco em rotas /tecnicos/:slug/:bairro (mas mostra todas)
      const arr = byRoute.get(r.route) || [];
      arr.push(r);
      byRoute.set(r.route, arr);
    }
    return Array.from(byRoute.entries())
      .map(([route, arr]) => {
        const lcps = arr.filter((x) => x.metric === "LCP").map((x) => x.value);
        const clss = arr.filter((x) => x.metric === "CLS").map((x) => x.value);
        const lcpAvg = avg(lcps);
        const lcpP75 = percentile(lcps, settings.percentile);
        const clsAvg = avg(clss);
        const clsP75 = percentile(clss, settings.percentile);
        return {
          route,
          lcpAvg,
          lcpP75,
          clsAvg,
          clsP75,
          samples: arr.length,
          worst: ratingForRoute(lcpP75, clsP75, settings.lcpLimit, settings.clsLimit),
        };
      })
      .sort((a, b) => {
        const order = { poor: 0, "needs-improvement": 1, good: 2 } as const;
        return order[a.worst] - order[b.worst] || b.samples - a.samples;
      });
  }, [records, settings]);

  const alerts = agg.filter((a) => a.worst !== "good");
  const bairroAlerts = alerts.filter((a) => /\/tecnicos\/[^/]+\/[^/]+/.test(a.route));

  return (
    <>
      <Helmet>
        <title>Web Vitals (CLS/LCP) — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="container py-8 max-w-5xl">
        <Link to="/admin" className="text-sm text-muted-foreground inline-flex items-center gap-1 mb-4 hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Voltar ao admin
        </Link>

        <header className="mb-6 flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary">Web Vitals por rota</h1>
            <p className="text-sm text-muted-foreground mt-1">
              CLS e LCP agregados nos últimos {settings.days} dias. Limites: LCP &lt; {settings.lcpLimit}ms · CLS &lt; {settings.clsLimit} · percentil p{Math.round(settings.percentile * 100)}.
              {" "}Fonte: <strong>{source === "supabase" ? "Supabase (cross-usuário)" : "localStorage (fallback)"}</strong>
              {loading && " — carregando…"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setTick((t) => t + 1)}>
              <RefreshCw className="h-4 w-4 mr-1" /> Atualizar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm("Apagar todas as métricas armazenadas localmente?")) {
                  clearVitals();
                  setTick((t) => t + 1);
                }
              }}
            >
              <Trash2 className="h-4 w-4 mr-1" /> Limpar
            </Button>
          </div>
        </header>

        <div className="mb-6 border rounded-lg p-4 bg-muted/30">
          <div className="flex items-center gap-2 mb-3">
            <Settings2 className="h-4 w-4 text-primary" />
            <strong className="text-sm">Limiares de alerta (salvos no navegador)</strong>
          </div>
          <div className="grid sm:grid-cols-4 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">LCP máximo (ms)</Label>
              <Input type="number" min={500} max={10000} value={settings.lcpLimit} onChange={(e) => updateSettings({ lcpLimit: Math.max(500, Number(e.target.value) || 2500) })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">CLS máximo</Label>
              <Input type="number" min={0} max={1} step={0.01} value={settings.clsLimit} onChange={(e) => updateSettings({ clsLimit: Math.max(0, Number(e.target.value) || 0.1) })} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Percentil</Label>
              <Select value={String(settings.percentile)} onValueChange={(v) => updateSettings({ percentile: (Number(v) as 0.75 | 0.9) })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent className="bg-background z-50">
                  <SelectItem value="0.75">p75 (padrão Google)</SelectItem>
                  <SelectItem value="0.9">p90 (mais rigoroso)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Janela (dias)</Label>
              <Select value={String(settings.days)} onValueChange={(v) => updateSettings({ days: Number(v) })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent className="bg-background z-50">
                  {[3, 7, 14, 30].map((d) => <SelectItem key={d} value={String(d)}>{d} dias</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {alerts.length > 0 && (
          <div className="mb-6 rounded-lg border border-amber-300/60 bg-amber-50 dark:bg-amber-900/20 p-4 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <strong className="text-amber-900 dark:text-amber-200">
                {alerts.length} rota{alerts.length > 1 ? "s" : ""} acima do limite
                {bairroAlerts.length > 0 && ` — ${bairroAlerts.length} em páginas bairro×especialidade`}
              </strong>
              <ul className="list-disc ml-5 mt-1 text-amber-900/90 dark:text-amber-200/80">
                {alerts.slice(0, 6).map((a) => (
                  <li key={a.route}>
                    <code className="text-xs">{a.route}</code> — LCP p{Math.round(settings.percentile * 100)} {Math.round(a.lcpP75)}ms · CLS p{Math.round(settings.percentile * 100)} {a.clsP75.toFixed(3)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {agg.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center border border-dashed rounded-lg">
            Sem amostras ainda. Navegue pelo site (em outra aba) e volte aqui.
          </p>
        ) : (
          <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wide">
                <tr>
                  <th className="text-left px-3 py-2">Rota</th>
                  <th className="text-right px-3 py-2">LCP avg</th>
                  <th className="text-right px-3 py-2">LCP p75</th>
                  <th className="text-right px-3 py-2">CLS avg</th>
                  <th className="text-right px-3 py-2">CLS p75</th>
                  <th className="text-right px-3 py-2">Amostras</th>
                  <th className="text-right px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {agg.map((a) => (
                  <tr key={a.route} className="border-t">
                    <td className="px-3 py-2 font-mono text-xs break-all">{a.route}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{Math.round(a.lcpAvg)}ms</td>
                    <td className="px-3 py-2 text-right tabular-nums">{Math.round(a.lcpP75)}ms</td>
                    <td className="px-3 py-2 text-right tabular-nums">{a.clsAvg.toFixed(3)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{a.clsP75.toFixed(3)}</td>
                    <td className="px-3 py-2 text-right">{a.samples}</td>
                    <td className="px-3 py-2 text-right">
                      <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded ${ratingClass(a.worst)}`}>
                        {a.worst === "good" ? "OK" : a.worst === "needs-improvement" ? "Atenção" : "Crítico"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground mt-4">
          Coleta local (localStorage) por dispositivo. Para agregação cross-usuário, integre `getVitals()` a uma tabela no backend.
        </p>
      </div>
    </>
  );
};

export default WebVitalsPanel;