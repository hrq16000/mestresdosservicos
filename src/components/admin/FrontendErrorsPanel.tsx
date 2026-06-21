import { useEffect, useState } from "react";
import {
  getFrontendErrors,
  clearFrontendErrors,
  type FrontendErrorRecord,
} from "@/lib/errorMonitor";
import { AlertTriangle, Trash2, RefreshCw } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

/**
 * Painel admin para inspecionar erros de frontend capturados
 * pelo errorMonitor (render boundary, window.onerror, promise rejections
 * e detector de tela branca).
 */
export default function FrontendErrorsPanel() {
  const [records, setRecords] = useState<FrontendErrorRecord[]>([]);
  const [releaseFilter, setReleaseFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const refresh = () => setRecords(getFrontendErrors().slice().reverse());

  useEffect(() => {
    refresh();
    const id = window.setInterval(refresh, 5000);
    return () => window.clearInterval(id);
  }, []);

  const handleClear = () => {
    clearFrontendErrors();
    refresh();
  };

  const releases = Array.from(new Set(records.map((r) => r.release || "dev"))).sort();
  const types = Array.from(new Set(records.map((r) => r.type))).sort();

  const filtered = records.filter(
    (r) =>
      (releaseFilter === "all" || (r.release || "dev") === releaseFilter) &&
      (typeFilter === "all" || r.type === typeFilter),
  );

  // Série diária (últimos 30 dias)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days: { day: string; count: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({ day: key.slice(5), count: 0 });
  }
  const dayIndex = new Map(days.map((d, i) => [d.day, i]));
  filtered.forEach((r) => {
    const k = r.timestamp.slice(5, 10);
    const idx = dayIndex.get(k);
    if (idx !== undefined) days[idx].count += 1;
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <h2 className="text-lg font-semibold text-foreground">
            Erros de Frontend ({filtered.length}/{records.length})
          </h2>
        </div>
        <div className="flex gap-2">
          <select
            value={releaseFilter}
            onChange={(e) => setReleaseFilter(e.target.value)}
            className="text-sm px-2 py-1.5 rounded-md border border-border bg-background"
            aria-label="Filtrar por release"
          >
            <option value="all">Todas as releases</option>
            {releases.map((r) => (
              <option key={r} value={r}>
                rel {r}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-sm px-2 py-1.5 rounded-md border border-border bg-background"
            aria-label="Filtrar por tipo"
          >
            <option value="all">Todos os tipos</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
          >
            <RefreshCw className="h-4 w-4" /> Atualizar
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
          >
            <Trash2 className="h-4 w-4" /> Limpar
          </button>
        </div>
      </div>

      <div className="mb-6 h-44 bg-background/60 border border-border rounded-md p-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={days} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={3} />
            <YAxis allowDecimals={false} tick={{ fontSize: 10 }} width={28} />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted))" }}
              contentStyle={{
                background: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                fontSize: 12,
              }}
            />
            <Bar dataKey="count" fill="hsl(var(--destructive))" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Nenhum erro no filtro atual. ✅
        </p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((r, i) => (
            <li
              key={i}
              className="border border-border rounded-md p-3 text-sm bg-background"
            >
              <div className="flex flex-wrap gap-2 items-center justify-between mb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-destructive/10 text-destructive">
                    {r.type}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    rel {r.release || "dev"}
                  </span>
                  {r.userEmail || r.userId ? (
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary">
                      {r.userEmail || r.userId}
                    </span>
                  ) : null}
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(r.timestamp).toLocaleString("pt-BR")}
                </span>
              </div>
              <p className="font-medium text-foreground break-words">{r.message}</p>
              <p className="text-xs text-muted-foreground break-all mt-1">
                {r.route || r.url}
              </p>
              {(r.device || r.prefs) && (
                <p className="text-[11px] text-muted-foreground mt-1">
                  {r.device?.viewport ? `📐 ${r.device.viewport}` : ""}{" "}
                  {r.device?.connection ? `📶 ${r.device.connection}` : ""}{" "}
                  {r.prefs?.lang ? `🌐 ${r.prefs.lang}` : ""}{" "}
                  {r.prefs?.timezone ? `🕒 ${r.prefs.timezone}` : ""}{" "}
                  {r.prefs?.colorScheme ? `🎨 ${r.prefs.colorScheme}` : ""}
                </p>
              )}
              {r.stack && (
                <details className="mt-2">
                  <summary className="text-xs cursor-pointer text-primary">
                    stack
                  </summary>
                  <pre className="text-[11px] mt-1 whitespace-pre-wrap break-all bg-muted/40 p-2 rounded">
                    {r.stack}
                  </pre>
                </details>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs text-muted-foreground">
        Registros locais (este navegador) das últimas 25 ocorrências, com
        usuário, rota, device e preferências. Erros críticos disparam alerta
        por WhatsApp e e-mail via <code>notify-admin</code>.
      </p>
    </div>
  );
}