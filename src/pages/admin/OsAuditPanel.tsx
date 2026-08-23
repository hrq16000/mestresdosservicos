import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw, Loader2, ShieldCheck, AlertTriangle, Gauge, Search } from "lucide-react";

interface Row {
  id: string;
  phone_masked: string;
  ip_address: string | null;
  user_agent: string | null;
  protocols: string[];
  results_count: number;
  viewed_fields: string[];
  consent: boolean;
  outcome: string;
  duration_ms: number | null;
  created_at: string;
}

const RANGES = [
  { key: "24", label: "24 horas" },
  { key: "168", label: "7 dias" },
  { key: "720", label: "30 dias" },
] as const;

const fmt = (iso: string) => new Date(iso).toLocaleString("pt-BR");

const OsAuditPanel = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState<(typeof RANGES)[number]["key"]>("168");
  const [q, setQ] = useState("");

  const load = async () => {
    setLoading(true);
    const since = new Date(Date.now() - Number(range) * 3_600_000).toISOString();
    const { data, error } = await supabase
      .from("os_lookup_audit")
      .select("*")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) console.error("[os-audit]", error);
    setRows((data as unknown as Row[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return rows;
    return rows.filter(
      (r) =>
        r.phone_masked.toLowerCase().includes(t) ||
        (r.ip_address ?? "").toLowerCase().includes(t) ||
        r.protocols.join(" ").toLowerCase().includes(t) ||
        r.outcome.toLowerCase().includes(t),
    );
  }, [rows, q]);

  const stats = useMemo(() => {
    const total = rows.length;
    const notFound = rows.filter((r) => r.outcome === "not_found").length;
    const errors = rows.filter((r) => r.outcome !== "ok" && r.outcome !== "not_found").length;
    const withMedia = rows.filter((r) => r.viewed_fields.includes("anexos")).length;
    const durations = rows.map((r) => r.duration_ms ?? 0).filter(Boolean).sort((a, b) => a - b);
    const p95 = durations.length ? durations[Math.floor(durations.length * 0.95) - 1] ?? durations[durations.length - 1] : 0;
    const avg = durations.length ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length) : 0;
    const hours = Number(range);
    return {
      total,
      perHour: hours ? (total / hours).toFixed(1) : "0",
      notFoundPct: total ? Math.round((notFound / total) * 100) : 0,
      errors,
      withMedia,
      avg,
      p95,
      slaBreaches: durations.filter((d) => d > 3000).length,
    };
  }, [rows, range]);

  /** Distribuição por dia para leitura rápida de picos/abusos. */
  const byDay = useMemo(() => {
    const map = new Map<string, number>();
    rows.forEach((r) => {
      const d = new Date(r.created_at).toLocaleDateString("pt-BR");
      map.set(d, (map.get(d) ?? 0) + 1);
    });
    const entries = Array.from(map.entries()).reverse();
    const max = Math.max(1, ...entries.map(([, n]) => n));
    return { entries, max };
  }, [rows]);

  return (
    <>
      <Helmet>
        <title>Auditoria — consultas públicas de OS · Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Button asChild variant="ghost" size="sm">
            <Link to="/admin"><ArrowLeft className="h-4 w-4 mr-1" /> Admin</Link>
          </Button>
          <Button onClick={load} variant="outline" size="sm" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="ml-1">Recarregar</span>
          </Button>
        </div>

        <h1 className="text-2xl font-bold mb-1">Auditoria de consultas públicas de OS</h1>
        <p className="text-sm text-muted-foreground mb-5">
          Cada linha é uma consulta feita em <code className="text-xs">/status-os</code> com aceite LGPD.
          Telefones são gravados mascarados; nenhum dado sensível do cliente é exibido aqui.
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {RANGES.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => setRange(r.key)}
              className={`min-h-9 rounded-full border px-3 text-xs font-medium ${
                range === r.key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
          <div className="relative ml-auto">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por IP, protocolo, telefone…"
              aria-label="Buscar nas consultas auditadas"
              className="h-9 w-64 max-w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { l: "Consultas", v: String(stats.total), s: `${stats.perHour}/h`, I: ShieldCheck },
            { l: "Sem resultado", v: `${stats.notFoundPct}%`, s: `${stats.errors} erro(s)`, I: AlertTriangle },
            { l: "Latência média", v: `${stats.avg} ms`, s: `p95 ${stats.p95} ms`, I: Gauge },
            { l: "Acima de 3s (SLA)", v: String(stats.slaBreaches), s: `${stats.withMedia} com anexos`, I: Gauge },
          ].map(({ l, v, s, I }) => (
            <div key={l} className="rounded-xl border border-border bg-card p-4">
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                <I className="h-3.5 w-3.5" aria-hidden /> {l}
              </p>
              <p className="text-2xl font-bold text-primary leading-none">{v}</p>
              <p className="text-xs text-muted-foreground mt-1">{s}</p>
            </div>
          ))}
        </div>

        <section className="rounded-xl border border-border bg-card p-4 mb-6">
          <h2 className="text-sm font-semibold mb-3">Consultas por dia</h2>
          {byDay.entries.length === 0 ? (
            <p className="text-sm text-muted-foreground">Sem dados no período.</p>
          ) : (
            <ul className="space-y-1.5">
              {byDay.entries.map(([day, n]) => (
                <li key={day} className="flex items-center gap-2 text-xs">
                  <span className="w-20 shrink-0 text-muted-foreground">{day}</span>
                  <span className="h-2.5 rounded bg-primary" style={{ width: `${(n / byDay.max) * 100}%` }} />
                  <span className="text-muted-foreground">{n}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-xs">
            <caption className="sr-only">Consultas públicas de OS auditadas</caption>
            <thead className="bg-muted/50 text-left">
              <tr>
                {["Data/hora", "Telefone", "IP", "Protocolos", "Dados exibidos", "Resultado", "ms"].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-t border-border align-top">
                  <td className="px-3 py-2 whitespace-nowrap">{fmt(r.created_at)}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.phone_masked}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{r.ip_address ?? "—"}</td>
                  <td className="px-3 py-2">{r.protocols.join(", ") || "—"}</td>
                  <td className="px-3 py-2">{r.viewed_fields.join(", ") || "—"}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span
                      className={`rounded-full px-2 py-0.5 ${
                        r.outcome === "ok"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"
                      }`}
                    >
                      {r.outcome}
                    </span>
                  </td>
                  <td className="px-3 py-2">{r.duration_ms ?? "—"}</td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-3 py-6 text-center text-muted-foreground">
                    Nenhuma consulta no período/filtro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default OsAuditPanel;
