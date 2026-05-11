import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Loader2, RefreshCw, MapPin, Globe2, Smartphone, Hand, AlertTriangle, Ban } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Row = {
  id: string;
  session_id: string | null;
  source: "ip" | "gps" | "manual" | "denied" | "error";
  provider: string | null;
  city: string | null;
  neighborhood: string | null;
  region: string | null;
  country: string | null;
  consent: boolean;
  page_path: string | null;
  user_agent: string | null;
  created_at: string;
};

const SOURCE_META: Record<Row["source"], { label: string; icon: typeof MapPin; tone: string }> = {
  ip: { label: "IP (silencioso)", icon: Globe2, tone: "bg-blue-500/10 text-blue-700 dark:text-blue-300" },
  gps: { label: "GPS (consentido)", icon: Smartphone, tone: "bg-green-500/10 text-green-700 dark:text-green-300" },
  manual: { label: "Manual (usuário)", icon: Hand, tone: "bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  denied: { label: "Permissão negada", icon: Ban, tone: "bg-red-500/10 text-red-700 dark:text-red-300" },
  error: { label: "Falha de detecção", icon: AlertTriangle, tone: "bg-muted text-muted-foreground" },
};

const groupBy = <T,>(arr: T[], key: (t: T) => string) => {
  const m = new Map<string, number>();
  arr.forEach((x) => {
    const k = key(x) || "(sem dado)";
    m.set(k, (m.get(k) || 0) + 1);
  });
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};

const Bar = ({ value, max }: { value: number; max: number }) => (
  <div className="h-2 bg-muted rounded overflow-hidden">
    <div className="h-full bg-primary" style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
  </div>
);

const RankTable = ({ rows, head }: { rows: [string, number][]; head: string }) => {
  const max = rows[0]?.[1] || 0;
  const total = rows.reduce((s, [, v]) => s + v, 0);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{head}</span>
        <span>Total: {total}</span>
      </div>
      {rows.length === 0 && (
        <p className="text-sm text-muted-foreground py-4 text-center">Sem registros ainda.</p>
      )}
      {rows.map(([label, value]) => (
        <div key={label} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="font-medium truncate pr-2">{label}</span>
            <span className="tabular-nums text-muted-foreground">{value}</span>
          </div>
          <Bar value={value} max={max} />
        </div>
      ))}
    </div>
  );
};

const LocalizacaoPanel = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    (async () => {
      const { data, error } = await supabase
        .from("location_consent_log" as any)
        .select("*")
        .order("created_at", { ascending: false })
        .limit(2000);
      if (cancelled) return;
      if (error) setError(error.message);
      else setRows((data || []) as unknown as Row[]);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [tick]);

  const totals = useMemo(() => {
    const t = { total: rows.length, ip: 0, gps: 0, manual: 0, denied: 0, error: 0, consented: 0 };
    rows.forEach((r) => {
      t[r.source] = (t as any)[r.source] + 1;
      if (r.consent) t.consented += 1;
    });
    return t;
  }, [rows]);

  const byCity = useMemo(
    () => groupBy(rows.filter((r) => r.city), (r) => r.city || ""),
    [rows]
  );
  const bySource = useMemo(
    () => groupBy(rows, (r) => SOURCE_META[r.source]?.label || r.source),
    [rows]
  );
  const byProvider = useMemo(
    () => groupBy(rows.filter((r) => r.provider), (r) => r.provider || ""),
    [rows]
  );
  const byCountry = useMemo(
    () => groupBy(rows.filter((r) => r.country), (r) => r.country || ""),
    [rows]
  );

  // Trilha por sessão: agrupa eventos por session_id e ordena cronologicamente.
  const sessions = useMemo(() => {
    const m = new Map<string, Row[]>();
    rows.forEach((r) => {
      const k = r.session_id || `(sem-sessao)-${r.id}`;
      const arr = m.get(k) || [];
      arr.push(r);
      m.set(k, arr);
    });
    return [...m.entries()]
      .map(([sid, evs]) => ({
        session_id: sid,
        events: [...evs].sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at)),
        last: evs.reduce((acc, e) => (acc > e.created_at ? acc : e.created_at), evs[0].created_at),
      }))
      .sort((a, b) => +new Date(b.last) - +new Date(a.last))
      .slice(0, 100);
  }, [rows]);

  return (
    <div className="container py-8 space-y-6">
      <Helmet>
        <title>Localização & consentimento | Admin — Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Localização & consentimento</h1>
          <p className="text-sm text-muted-foreground">
            Trilha de auditoria do fluxo IP → GPS → quiz, agregada por cidade e origem.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setTick((t) => t + 1)}>
          <RefreshCw className="h-4 w-4 mr-1" /> Atualizar
        </Button>
      </header>

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              ["Total de registros", totals.total],
              ["Detecções por IP", totals.ip],
              ["Confirmações por GPS", totals.gps],
              [
                "Taxa de consentimento",
                totals.total ? `${Math.round((totals.consented / totals.total) * 100)}%` : "—",
              ],
            ].map(([label, value]) => (
              <Card key={String(label)}>
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-2xl font-bold tabular-nums">{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="city">
            <TabsList>
              <TabsTrigger value="city">Por cidade</TabsTrigger>
              <TabsTrigger value="source">Por origem</TabsTrigger>
              <TabsTrigger value="provider">Por provedor</TabsTrigger>
              <TabsTrigger value="sessions">Trilha por sessão</TabsTrigger>
            </TabsList>

            <TabsContent value="city">
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Cidades detectadas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RankTable rows={byCity} head="Cidade" />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Países (validação anti-fraude)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RankTable rows={byCountry} head="País" />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="source">
              <Card>
                <CardHeader>
                  <CardTitle>Origem da detecção</CardTitle>
                </CardHeader>
                <CardContent>
                  <RankTable rows={bySource} head="Origem" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="provider">
              <Card>
                <CardHeader>
                  <CardTitle>Provedor utilizado (cascata IP)</CardTitle>
                </CardHeader>
                <CardContent>
                  <RankTable rows={byProvider} head="Provedor" />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sessions">
              <Card>
                <CardHeader>
                  <CardTitle>Últimas sessões — trilha IP → GPS → quiz</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sessions.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-6">
                      Nenhuma sessão registrada ainda.
                    </p>
                  )}
                  {sessions.map((s) => (
                    <div key={s.session_id} className="border rounded-md p-3 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <code className="text-muted-foreground truncate max-w-[200px] sm:max-w-md">
                          {s.session_id}
                        </code>
                        <span className="text-muted-foreground">
                          {new Date(s.last).toLocaleString("pt-BR")}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {s.events.map((e) => {
                          const meta = SOURCE_META[e.source];
                          const Icon = meta?.icon || MapPin;
                          return (
                            <div
                              key={e.id}
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${meta?.tone || "bg-muted"}`}
                              title={`${e.created_at} · ${e.page_path || ""}`}
                            >
                              <Icon className="h-3 w-3" />
                              <span>{meta?.label || e.source}</span>
                              {e.city && <span className="font-semibold">· {e.city}</span>}
                              {e.consent && (
                                <Badge variant="outline" className="h-4 px-1 text-[9px] border-current">
                                  ok
                                </Badge>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      {s.events[0]?.page_path && (
                        <p className="text-[11px] text-muted-foreground truncate">
                          Início em <code>{s.events[0].page_path}</code>
                        </p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

export default LocalizacaoPanel;