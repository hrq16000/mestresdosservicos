import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link } from "@/lib/router-compat";
import { ArrowLeft, RefreshCw, Trash2, Filter, Download } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getFrontendErrors,
  clearFrontendErrors,
  type FrontendErrorRecord,
} from "@/lib/errorMonitor";

/** Erros vindos de boundaries de tooltip recebem esta marcação no log. */
const TOOLTIP_TAG = "[TooltipProvider]";

const isTooltip = (r: FrontendErrorRecord) =>
  r.message.includes(TOOLTIP_TAG) ||
  /tooltip/i.test(r.componentStack ?? "") ||
  /tooltip/i.test(r.stack ?? "");

export default function RuntimeErrorsPanel() {
  const [records, setRecords] = useState<FrontendErrorRecord[]>([]);
  const [routeFilter, setRouteFilter] = useState("");
  const [onlyTooltip, setOnlyTooltip] = useState(false);

  const load = () => setRecords([...getFrontendErrors()].reverse());
  useEffect(load, []);

  const filtered = useMemo(
    () =>
      records.filter((r) => {
        if (onlyTooltip && !isTooltip(r)) return false;
        if (routeFilter && !(r.route ?? "").toLowerCase().includes(routeFilter.toLowerCase()))
          return false;
        return true;
      }),
    [records, routeFilter, onlyTooltip],
  );

  const routes = useMemo(
    () => Array.from(new Set(records.map((r) => r.route ?? "—"))).sort(),
    [records],
  );

  /** Exporta os registros filtrados (com stack) em CSV para auditoria rápida. */
  const exportCsv = () => {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["data", "rota", "tipo", "tooltip", "mensagem", "stack", "componentStack", "url"];
    const rows = filtered.map((r) => [
      r.timestamp ?? "",
      r.route ?? "",
      r.type ?? "",
      isTooltip(r) ? "sim" : "nao",
      r.message,
      r.stack ?? "",
      r.componentStack ?? "",
      r.url ?? "",
    ]);
    const csv = [header, ...rows].map((row) => row.map(esc).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `runtime-errors-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <Helmet>
        <title>Runtime errors | Admin Mestre dos Serviços</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="bg-background min-h-[80vh]">
        <section className="container py-8 max-w-6xl">
          <Button asChild variant="ghost" size="sm" className="mb-4">
            <Link to="/admin">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao painel
            </Link>
          </Button>

          <h1 className="font-display text-2xl md:text-3xl font-bold mb-1">
            Últimos runtime errors
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            Registros locais deste navegador (últimos 25), com stack trace, rota e marcação{" "}
            <code className="text-xs">{TOOLTIP_TAG}</code> para falhas de tooltip.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <Input
                value={routeFilter}
                onChange={(e) => setRouteFilter(e.target.value)}
                placeholder="Filtrar por rota (ex.: /facilities)"
                className="w-64"
                aria-label="Filtrar por rota"
                list="rotas-com-erro"
              />
              <datalist id="rotas-com-erro">
                {routes.map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </div>
            <Button
              variant={onlyTooltip ? "default" : "outline"}
              size="sm"
              onClick={() => setOnlyTooltip((v) => !v)}
            >
              Somente {TOOLTIP_TAG}
            </Button>
            <Button variant="outline" size="sm" onClick={exportCsv} disabled={filtered.length === 0}>
              <Download className="h-4 w-4 mr-2" />
              Exportar CSV
            </Button>
            <Button variant="outline" size="sm" onClick={load}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Atualizar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                clearFrontendErrors();
                load();
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Limpar
            </Button>
            <span className="text-sm text-muted-foreground">
              {filtered.length} de {records.length} registros
            </span>
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted-foreground border border-border/60 rounded-xl p-8 text-center">
              Nenhum erro registrado com os filtros atuais.
            </p>
          ) : (
            <ul className="space-y-4">
              {filtered.map((r, i) => (
                <li key={`${r.timestamp}-${i}`} className="rounded-xl border border-border/60 bg-card p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                    <span className="rounded bg-destructive/10 text-destructive px-2 py-0.5 font-semibold">
                      {r.type}
                    </span>
                    {isTooltip(r) && (
                      <span className="rounded bg-secondary/20 text-foreground px-2 py-0.5 font-semibold">
                        {TOOLTIP_TAG}
                      </span>
                    )}
                    <span className="text-muted-foreground">
                      {new Date(r.timestamp).toLocaleString("pt-BR")}
                    </span>
                    <span className="text-muted-foreground">rota: {r.route || "—"}</span>
                    <span className="text-muted-foreground">release: {r.release ?? "—"}</span>
                    {r.device?.viewport && (
                      <span className="text-muted-foreground">viewport: {r.device.viewport}</span>
                    )}
                  </div>
                  <p className="font-medium text-foreground mb-2 break-words">{r.message}</p>
                  {(r.stack || r.componentStack) && (
                    <details>
                      <summary className="text-sm text-primary cursor-pointer">Ver stack trace</summary>
                      <pre className="mt-2 text-xs bg-muted/50 rounded p-3 overflow-auto max-h-72 whitespace-pre-wrap">
                        {r.stack}
                        {r.componentStack ? `\n\n--- component stack ---\n${r.componentStack}` : ""}
                      </pre>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
