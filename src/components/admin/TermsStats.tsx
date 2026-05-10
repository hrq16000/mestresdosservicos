import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Loader2 } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Row = { accepted_at: string; servico: string | null };
type WindowDays = 7 | 30 | 90;

const WINDOWS: WindowDays[] = [7, 30, 90];

const TermsStats = () => {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);
  const [windowDays, setWindowDays] = useState<WindowDays>(30);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const since = new Date(Date.now() - 90 * 86400000).toISOString();
      const { data } = await supabase
        .from("terms_acceptance")
        .select("accepted_at, servico")
        .gte("accepted_at", since)
        .order("accepted_at", { ascending: true })
        .limit(5000);
      setRows((data as Row[]) || []);
      setLoading(false);
    })();
  }, []);

  const cutoff = Date.now() - windowDays * 86400000;
  const filtered = rows.filter((r) => new Date(r.accepted_at).getTime() >= cutoff);

  // counts by service
  const svcMap = new Map<string, number>();
  for (const r of filtered) {
    const k = (r.servico || "Não informado").trim() || "Não informado";
    svcMap.set(k, (svcMap.get(k) || 0) + 1);
  }
  const byService = [...svcMap.entries()]
    .map(([servico, total]) => ({ servico, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10);

  // daily timeseries
  const dayMap = new Map<string, number>();
  for (let i = windowDays - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    dayMap.set(key, 0);
  }
  for (const r of filtered) {
    const key = r.accepted_at.slice(0, 10);
    if (dayMap.has(key)) dayMap.set(key, (dayMap.get(key) || 0) + 1);
  }
  const daily = [...dayMap.entries()].map(([dia, total]) => ({
    dia: dia.slice(5),
    total,
  }));

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">
            Resumo de Aceites
          </h2>
        </div>
        <div className="flex gap-1">
          {WINDOWS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setWindowDays(d)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                windowDays === d
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/40 text-foreground border-border hover:bg-muted"
              }`}
            >
              {d} dias
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Total no período</p>
                <p className="text-2xl font-bold tabular-nums">{filtered.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Média/dia</p>
                <p className="text-2xl font-bold tabular-nums">
                  {(filtered.length / windowDays).toFixed(1)}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Serviços distintos</p>
                <p className="text-2xl font-bold tabular-nums">{byService.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Top serviço</p>
                <p className="text-base font-semibold truncate">
                  {byService[0]?.servico || "—"}
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {byService[0]?.total || 0} aceites
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Aceites por dia</CardTitle>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={daily} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="dia" tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                    <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--popover))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Top 10 serviços</CardTitle>
              </CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={byService}
                    layout="vertical"
                    margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fontSize: 10 }} allowDecimals={false} />
                    <YAxis
                      dataKey="servico"
                      type="category"
                      tick={{ fontSize: 10 }}
                      width={110}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--popover))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="total" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default TermsStats;