import { useEffect, useState } from "react";
import {
  getFrontendErrors,
  clearFrontendErrors,
  type FrontendErrorRecord,
} from "@/lib/errorMonitor";
import { AlertTriangle, Trash2, RefreshCw, Search, FileDown, FileText, X } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
// jspdf e jspdf-autotable são importados sob demanda dentro de exportPdf()
// para não engordar o bundle do painel admin.

/**
 * Painel admin para inspecionar erros de frontend capturados
 * pelo errorMonitor (render boundary, window.onerror, promise rejections
 * e detector de tela branca).
 */
export default function FrontendErrorsPanel() {
  const [records, setRecords] = useState<FrontendErrorRecord[]>([]);
  const [releaseFilter, setReleaseFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<FrontendErrorRecord | null>(null);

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

  const q = search.trim().toLowerCase();
  const filtered = records.filter((r) => {
    if (releaseFilter !== "all" && (r.release || "dev") !== releaseFilter) return false;
    if (typeFilter !== "all" && r.type !== typeFilter) return false;
    if (!q) return true;
    const hay = [
      r.route,
      r.url,
      r.message,
      r.userEmail,
      r.userId,
      r.device?.platform,
      r.device?.viewport,
      r.device?.connection,
      r.userAgent,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  const buildCsv = () => {
    const head = [
      "timestamp",
      "type",
      "release",
      "route",
      "userEmail",
      "userId",
      "viewport",
      "connection",
      "platform",
      "lang",
      "timezone",
      "message",
    ];
    const esc = (v: unknown) => {
      const s = String(v ?? "").replace(/"/g, '""');
      return `"${s}"`;
    };
    const rows = filtered.map((r) =>
      [
        r.timestamp,
        r.type,
        r.release || "dev",
        r.route || r.url,
        r.userEmail || "",
        r.userId || "",
        r.device?.viewport || "",
        r.device?.connection || "",
        r.device?.platform || "",
        r.prefs?.lang || "",
        r.prefs?.timezone || "",
        r.message,
      ]
        .map(esc)
        .join(","),
    );
    return [head.map(esc).join(","), ...rows].join("\n");
  };

  const downloadFile = (name: string, blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const exportCsv = () => {
    const blob = new Blob([buildCsv()], { type: "text/csv;charset=utf-8" });
    downloadFile(`mds-frontend-errors-${Date.now()}.csv`, blob);
  };

  const exportPdf = async () => {
    const [{ default: JsPDF }, { default: autoTable }] = await Promise.all([
      import("jspdf"),
      import("jspdf-autotable"),
    ]);
    const doc = new JsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    doc.setFontSize(14);
    doc.text("Mestre dos Serviços — Erros de Frontend", 40, 36);
    doc.setFontSize(9);
    doc.text(
      `Gerado em ${new Date().toLocaleString("pt-BR")} • release: ${
        releaseFilter === "all" ? "todas" : releaseFilter
      } • tipo: ${typeFilter} • busca: ${q || "—"} • registros: ${filtered.length}`,
      40,
      52,
    );
    autoTable(doc, {
      startY: 70,
      head: [["Quando", "Tipo", "Rel", "Rota", "Usuário", "Device", "Mensagem"]],
      body: filtered.map((r) => [
        new Date(r.timestamp).toLocaleString("pt-BR"),
        r.type,
        r.release || "dev",
        (r.route || r.url || "").slice(0, 60),
        r.userEmail || r.userId || "—",
        [r.device?.viewport, r.device?.connection].filter(Boolean).join(" • "),
        r.message.slice(0, 90),
      ]),
      styles: { fontSize: 8, cellPadding: 4 },
      headStyles: { fillColor: [220, 38, 38] },
    });
    doc.save(`mds-frontend-errors-${Date.now()}.pdf`);
  };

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
            onClick={exportCsv}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
            title="Exportar CSV"
          >
            <FileDown className="h-4 w-4" /> CSV
          </button>
          <button
            type="button"
            onClick={exportPdf}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted"
            title="Exportar PDF"
          >
            <FileText className="h-4 w-4" /> PDF
          </button>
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

      <div className="relative mb-4">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por rota, usuário, device, mensagem..."
          className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-border bg-background"
        />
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
              className="border border-border rounded-md p-3 text-sm bg-background cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => setSelected(r)}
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
        por WhatsApp e e-mail via <code>notify-admin</code> (escalonamento: 3
        ocorrências do mesmo tipo em 5 min, com cooldown de 30 min).
      </p>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex justify-end"
          onClick={() => setSelected(null)}
        >
          <aside
            className="bg-card border-l border-border w-full max-w-xl h-full overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Detalhe do erro</h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1 rounded hover:bg-muted"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <dl className="text-xs space-y-2">
              <div><dt className="font-medium text-muted-foreground">Tipo</dt><dd>{selected.type}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Quando</dt><dd>{new Date(selected.timestamp).toLocaleString("pt-BR")}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Release</dt><dd>{selected.release || "dev"}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Rota</dt><dd className="break-all">{selected.route || selected.url}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Usuário</dt><dd>{selected.userEmail || selected.userId || "anônimo"}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Mensagem</dt><dd className="break-words font-medium text-foreground">{selected.message}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Device</dt><dd>{JSON.stringify(selected.device)}</dd></div>
              <div><dt className="font-medium text-muted-foreground">Preferências</dt><dd>{JSON.stringify(selected.prefs)}</dd></div>
              <div><dt className="font-medium text-muted-foreground">User-Agent</dt><dd className="break-all">{selected.userAgent}</dd></div>
            </dl>
            {selected.stack && (
              <>
                <h4 className="text-xs font-semibold text-muted-foreground mt-4 mb-1">Stack</h4>
                <pre className="text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded">{selected.stack}</pre>
              </>
            )}
            {selected.componentStack && (
              <>
                <h4 className="text-xs font-semibold text-muted-foreground mt-3 mb-1">Component stack</h4>
                <pre className="text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded">{selected.componentStack}</pre>
              </>
            )}
            <h4 className="text-xs font-semibold text-muted-foreground mt-4 mb-1">Payload completo</h4>
            <pre className="text-[10px] whitespace-pre-wrap break-all bg-muted/40 p-3 rounded">
              {JSON.stringify(selected, null, 2)}
            </pre>
          </aside>
        </div>
      )}
    </div>
  );
}