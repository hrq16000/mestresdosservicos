import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ImageIcon, AlertCircle, ExternalLink, RefreshCcw } from "lucide-react";

type Issue = { level: "error" | "warn"; code: string; msg: string };
type Row = {
  path: string;
  status: "ok" | "warn" | "error" | "missing-html";
  title: string;
  description: string;
  ogImage: string;
  twitterImage: string;
  twitterCard: string;
  canonical: string;
  ogUrl: string;
  ogAlt: string;
  width?: number;
  height?: number;
  bytes?: number;
  thumb?: string;
  issues: Issue[];
};
type Summary = {
  generatedAt: string;
  total: number;
  ok: number;
  warn: number;
  error: number;
  missingHtml: number;
  uniqueOgImages: number;
  issueCounts: Record<string, number>;
};
type Report = { summary: Summary; rows: Row[] };

const REPORT_URL = "/reports/social-report-v2.json";
const THUMB_BASE = "/reports/";

const statusBadge = (s: Row["status"]) => {
  if (s === "ok") return <Badge className="bg-green-500/15 text-green-700">OK</Badge>;
  if (s === "warn")
    return <Badge variant="secondary" className="bg-amber-500/15 text-amber-700">Atenção</Badge>;
  if (s === "error") return <Badge variant="destructive">Erro</Badge>;
  return <Badge variant="outline">sem HTML</Badge>;
};

const SocialPreviewsSection = () => {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "error" | "warn" | "ok">("all");
  const [limit, setLimit] = useState(24);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const r = await fetch(`${REPORT_URL}?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = (await r.json()) as Report;
      setReport(j);
    } catch (e: any) {
      setError(e?.message || "Falha ao carregar relatório");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!report) return [];
    const q = filter.trim().toLowerCase();
    return report.rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.path.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
    });
  }, [report, filter, statusFilter]);

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2 flex-wrap">
          <span className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-secondary" />
            Previews sociais (og:image / twitter:image / favicon)
          </span>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <a href="/reports/social-report-v2.html" target="_blank" rel="noopener">
                <ExternalLink className="w-3 h-3 mr-1" /> Relatório completo
              </a>
            </Button>
            <Button onClick={load} variant="outline" size="sm" disabled={loading}>
              {loading ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <RefreshCcw className="w-3 h-3 mr-1" />}
              Recarregar
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Carregando relatório…
          </div>
        )}
        {error && (
          <div className="text-sm text-destructive flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {error}. Rode <code className="font-mono">bun run report:social:v2</code> para gerar.
          </div>
        )}
        {report && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
              <div className="rounded border p-2 text-center">
                <div className="text-xl font-bold">{report.summary.total}</div>
                <div className="text-[10px] uppercase text-muted-foreground">Rotas</div>
              </div>
              <div className="rounded border p-2 text-center bg-green-500/5">
                <div className="text-xl font-bold text-green-700">{report.summary.ok}</div>
                <div className="text-[10px] uppercase text-muted-foreground">OK</div>
              </div>
              <div className="rounded border p-2 text-center bg-amber-500/5">
                <div className="text-xl font-bold text-amber-700">{report.summary.warn}</div>
                <div className="text-[10px] uppercase text-muted-foreground">Atenção</div>
              </div>
              <div className="rounded border p-2 text-center bg-destructive/5">
                <div className="text-xl font-bold text-destructive">{report.summary.error}</div>
                <div className="text-[10px] uppercase text-muted-foreground">Erro</div>
              </div>
              <div className="rounded border p-2 text-center">
                <div className="text-xl font-bold">{report.summary.uniqueOgImages}</div>
                <div className="text-[10px] uppercase text-muted-foreground">og únicos</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4 items-center">
              <Input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filtrar por rota, título, descrição…"
                className="h-8 max-w-xs"
              />
              <div className="flex gap-1">
                {(["all", "error", "warn", "ok"] as const).map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={statusFilter === s ? "default" : "outline"}
                    onClick={() => setStatusFilter(s)}
                    className="h-8"
                  >
                    {s === "all" ? "Todas" : s.toUpperCase()}
                  </Button>
                ))}
              </div>
              <span className="text-xs text-muted-foreground ml-auto">
                Gerado: {new Date(report.summary.generatedAt).toLocaleString("pt-BR")}
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.slice(0, limit).map((r) => (
                <article
                  key={r.path}
                  className="rounded-lg border bg-card overflow-hidden flex flex-col"
                >
                  <div className="aspect-[1.91/1] bg-muted relative">
                    {r.thumb ? (
                      <img
                        src={THUMB_BASE + r.thumb}
                        alt={r.ogAlt || r.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs">
                        sem preview
                      </div>
                    )}
                    <div className="absolute top-2 right-2">{statusBadge(r.status)}</div>
                  </div>
                  <div className="p-3 flex flex-col gap-1.5 flex-1">
                    <div className="text-[10px] font-mono text-muted-foreground truncate">
                      {(r.canonical || r.ogUrl || r.path).replace(/^https?:\/\//, "")}
                    </div>
                    <h3 className="font-semibold text-sm leading-snug line-clamp-2">
                      {r.title || <span className="text-muted-foreground">sem og:title</span>}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {r.description || "sem og:description"}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {r.width && r.height && (
                        <Badge variant="outline" className="text-[10px]">
                          {r.width}×{r.height}
                        </Badge>
                      )}
                      {r.bytes && (
                        <Badge variant="outline" className="text-[10px]">
                          {(r.bytes / 1024).toFixed(0)}KB
                        </Badge>
                      )}
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          r.twitterCard === "summary_large_image"
                            ? "text-green-700"
                            : "text-amber-700"
                        }`}
                      >
                        tw:{r.twitterCard || "—"}
                      </Badge>
                      {r.ogAlt ? (
                        <Badge variant="outline" className="text-[10px] text-green-700">alt</Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] text-amber-700">sem alt</Badge>
                      )}
                    </div>
                    {r.issues.length > 0 && (
                      <details className="mt-1">
                        <summary className="text-[11px] cursor-pointer text-destructive">
                          {r.issues.length} issue(s)
                        </summary>
                        <ul className="mt-1 space-y-0.5">
                          {r.issues.map((i, k) => (
                            <li
                              key={k}
                              className={`text-[10px] ${
                                i.level === "error" ? "text-destructive" : "text-amber-700"
                              }`}
                            >
                              <code>{i.code}</code> — {i.msg}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                    <a
                      href={r.path}
                      target="_blank"
                      rel="noopener"
                      className="text-[11px] text-primary hover:underline mt-auto inline-flex items-center gap-1"
                    >
                      Abrir rota <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {filtered.length > limit && (
              <div className="mt-4 flex justify-center">
                <Button variant="outline" size="sm" onClick={() => setLimit((n) => n + 24)}>
                  Carregar mais ({filtered.length - limit} restantes)
                </Button>
              </div>
            )}
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-6">
                Nenhuma rota corresponde ao filtro.
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SocialPreviewsSection;