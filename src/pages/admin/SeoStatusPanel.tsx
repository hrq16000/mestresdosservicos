import { Helmet } from "@/lib/helmet-compat";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2, AlertCircle, RefreshCcw, ExternalLink, Loader2,
  AlertTriangle, Flame, History, Search,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import SocialPreviewsSection from "@/components/admin/SocialPreviewsSection";

const SITE = "https://www.mestredosservicos.com.br";

const SITEMAPS = [
  "/sitemap-index.xml",
  "/sitemap.xml",
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-neighborhoods.xml",
  "/sitemap-blog.xml",
  "/sitemap-tecnicos.xml",
  "/sitemap-tecnicos-bairros.xml",
  "/sitemap-interfones.xml",
  "/sitemap-hidraulica.xml",
  "/sitemap-eletronicos.xml",
  "/sitemap-construcao.xml",
  "/sitemap-premium.xml",
  "/sitemap-marcas-silos.xml",
  "/sitemap-servicos-cidade.xml",
  "/sitemap-capitais.xml",
];

const VALIDATE_ROUTES = [
  "/",
  "/interfones",
  "/interfones/curitiba",
  "/interfones/curitiba/batel",
  "/hidraulica",
  "/hidraulica/curitiba",
  "/hidraulica/curitiba/batel",
  "/tecnicos/eletricista/batel-curitiba",
  "/tecnicos/encanador/agua-verde-curitiba",
  "/blog",
];

const REINDEX_HISTORY_KEY = "mds_seo_reindex_history_v1";
const REINDEX_HISTORY_MAX = 20;
const SITEMAP_FRESH_WARN_DAYS = 14;

type SitemapInfo = {
  url: string;
  status: "ok" | "error" | "loading";
  urlCount?: number;
  lastmod?: string;
  size?: number;
  error?: string;
  ageDays?: number;
};

type RouteValidation = {
  route: string;
  status: "ok" | "warn" | "error" | "loading";
  schemas: string[];
  notes: string[];
  hasOg?: boolean;
  hasTwitter?: boolean;
  hasCanonical?: boolean;
};

type ReindexRun = {
  at: number;
  count: number;
  ok: boolean;
  error?: string;
  paths: string[];
};

type Priority = {
  level: "high" | "medium" | "low";
  area: "Sitemap" | "Rota" | "Reindex";
  msg: string;
  target?: string;
};

function fmtBytes(n?: number) {
  if (!n) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function daysSince(iso?: string): number | undefined {
  if (!iso) return undefined;
  const t = Date.parse(iso);
  if (isNaN(t)) return undefined;
  return Math.floor((Date.now() - t) / 86_400_000);
}

function loadHistory(): ReindexRun[] {
  try {
    const raw = localStorage.getItem(REINDEX_HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ReindexRun[];
  } catch {
    return [];
  }
}

function pushHistory(run: ReindexRun): ReindexRun[] {
  const next = [run, ...loadHistory()].slice(0, REINDEX_HISTORY_MAX);
  try {
    localStorage.setItem(REINDEX_HISTORY_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

async function fetchSitemap(url: string): Promise<SitemapInfo> {
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) return { url, status: "error", error: `HTTP ${r.status}` };
    const text = await r.text();
    const urlCount = (text.match(/<loc>/g) || []).length;
    const lastmodMatches = Array.from(text.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map((m) => m[1]);
    const lastmod = lastmodMatches.sort().slice(-1)[0];
    return { url, status: "ok", urlCount, lastmod, size: text.length, ageDays: daysSince(lastmod) };
  } catch (e: any) {
    return { url, status: "error", error: e?.message || "fetch failed" };
  }
}

async function validateRoute(route: string): Promise<RouteValidation> {
  try {
    const r = await fetch(route, { cache: "no-store" });
    if (!r.ok) return { route, status: "error", schemas: [], notes: [`HTTP ${r.status}`] };
    const html = await r.text();
    const ldMatches = Array.from(html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi));
    const schemas: string[] = [];
    const notes: string[] = [];
    for (const m of ldMatches) {
      try {
        const data = JSON.parse(m[1].trim());
        const items = Array.isArray(data) ? data : [data];
        for (const it of items) {
          if (it?.["@type"]) schemas.push(String(it["@type"]));
          if (it?.["@graph"]) {
            for (const g of it["@graph"]) if (g?.["@type"]) schemas.push(String(g["@type"]));
          }
        }
      } catch {
        notes.push("JSON-LD inválido");
      }
    }
    const hasTitle = !!html.match(/<title>[^<]+<\/title>/i);
    const hasDesc = !!html.match(/<meta[^>]+name=["']description["']/i);
    const hasCanonical = !!html.match(/<link[^>]+rel=["']canonical["']/i);
    const hasOg = !!html.match(/<meta[^>]+property=["']og:image["']/i);
    const hasTwitter = !!html.match(/<meta[^>]+name=["']twitter:image["']/i);
    if (!hasTitle) notes.push("sem <title>");
    if (!hasDesc) notes.push("sem meta description");
    if (!hasCanonical) notes.push("sem canonical");
    if (!hasOg) notes.push("sem og:image");
    if (!hasTwitter) notes.push("sem twitter:image");
    if (schemas.length === 0) notes.push("nenhum JSON-LD estático (injetado via React)");
    const hasHardErr = !hasTitle || !hasDesc || !hasCanonical;
    const status: RouteValidation["status"] = hasHardErr
      ? "error"
      : notes.length > 0
        ? "warn"
        : "ok";
    return { route, status, schemas, notes, hasOg, hasTwitter, hasCanonical };
  } catch (e: any) {
    return { route, status: "error", schemas: [], notes: [e?.message || "erro"] };
  }
}

function buildPriorities(
  sitemaps: SitemapInfo[],
  routes: RouteValidation[],
  history: ReindexRun[],
): Priority[] {
  const out: Priority[] = [];

  // Sitemap errors → high
  for (const s of sitemaps) {
    if (s.status === "error") {
      out.push({ level: "high", area: "Sitemap", msg: `Falha ao carregar (${s.error || "erro"})`, target: s.url });
    } else if (s.urlCount === 0) {
      out.push({ level: "medium", area: "Sitemap", msg: "Sitemap sem <loc>", target: s.url });
    } else if (s.ageDays !== undefined && s.ageDays > SITEMAP_FRESH_WARN_DAYS) {
      out.push({ level: "low", area: "Sitemap", msg: `lastmod com ${s.ageDays} dias`, target: s.url });
    }
  }

  // Route validation
  for (const r of routes) {
    if (r.status === "error") {
      out.push({ level: "high", area: "Rota", msg: `HTML quebrado/incompleto · ${r.notes[0] || ""}`, target: r.route });
    } else if (r.status === "warn") {
      const critical = r.notes.find((n) => /og:image|twitter:image|canonical|description|title/.test(n));
      if (critical) out.push({ level: "medium", area: "Rota", msg: critical, target: r.route });
    }
  }

  // Reindex hygiene
  const lastRun = history[0];
  if (!lastRun) {
    out.push({ level: "low", area: "Reindex", msg: "Nenhum disparo de IndexNow registrado" });
  } else {
    const days = Math.floor((Date.now() - lastRun.at) / 86_400_000);
    if (days >= 7) out.push({ level: "medium", area: "Reindex", msg: `Último IndexNow há ${days} dias` });
    if (!lastRun.ok) out.push({ level: "high", area: "Reindex", msg: `Último IndexNow falhou: ${lastRun.error || "—"}` });
  }

  // sort: high > medium > low
  const rank = { high: 0, medium: 1, low: 2 } as const;
  return out.sort((a, b) => rank[a.level] - rank[b.level]);
}

const SeoStatusPanel = () => {
  const [sitemaps, setSitemaps] = useState<SitemapInfo[]>(
    SITEMAPS.map((url) => ({ url, status: "loading" as const })),
  );
  const [routes, setRoutes] = useState<RouteValidation[]>([]);
  const [reindexing, setReindexing] = useState(false);
  const [validating, setValidating] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);
  const [history, setHistory] = useState<ReindexRun[]>([]);
  const [routeFilter, setRouteFilter] = useState("");

  useEffect(() => {
    setHistory(loadHistory());
    refreshSitemaps();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshSitemaps = async () => {
    setSitemaps(SITEMAPS.map((url) => ({ url, status: "loading" as const })));
    const results = await Promise.all(SITEMAPS.map(fetchSitemap));
    setSitemaps(results);
    setLastRun(new Date().toLocaleString("pt-BR"));
  };

  const runValidation = async () => {
    setValidating(true);
    setRoutes(VALIDATE_ROUTES.map((route) => ({ route, status: "loading" as const, schemas: [], notes: [] })));
    const results: RouteValidation[] = [];
    for (const r of VALIDATE_ROUTES) {
      results.push(await validateRoute(r));
      setRoutes([
        ...results,
        ...VALIDATE_ROUTES.slice(results.length).map((route) => ({
          route, status: "loading" as const, schemas: [], notes: [],
        })),
      ]);
    }
    setRoutes(results);
    setValidating(false);
  };

  const triggerReindex = async (paths: string[] = VALIDATE_ROUTES) => {
    setReindexing(true);
    try {
      const { error } = await supabase.functions.invoke("indexnow-ping", { body: { paths } });
      if (error) throw error;
      toast.success(`IndexNow disparado para ${paths.length} URLs`);
      setHistory(pushHistory({ at: Date.now(), count: paths.length, ok: true, paths }));
    } catch (e: any) {
      const msg = e?.message || "Falha ao disparar IndexNow";
      toast.error(msg);
      setHistory(pushHistory({ at: Date.now(), count: paths.length, ok: false, error: msg, paths }));
    } finally {
      setReindexing(false);
    }
  };

  const totalUrls = sitemaps.reduce((s, x) => s + (x.urlCount || 0), 0);
  const okCount = sitemaps.filter((s) => s.status === "ok").length;

  const priorities = useMemo(
    () => buildPriorities(sitemaps, routes, history),
    [sitemaps, routes, history],
  );
  const highCount = priorities.filter((p) => p.level === "high").length;
  const medCount = priorities.filter((p) => p.level === "medium").length;

  const filteredRoutes = useMemo(() => {
    if (!routeFilter.trim()) return routes;
    const q = routeFilter.toLowerCase();
    return routes.filter(
      (r) =>
        r.route.toLowerCase().includes(q) ||
        r.schemas.some((s) => s.toLowerCase().includes(q)) ||
        r.notes.some((n) => n.toLowerCase().includes(q)),
    );
  }, [routes, routeFilter]);

  return (
    <>
      <Helmet>
        <title>SEO Status v2 — Painel</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto px-4 py-10 max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold">SEO Status <span className="text-secondary text-base align-middle ml-2">v2</span></h1>
            <p className="text-muted-foreground text-sm">
              Painel de prioridades, sitemaps, reindexação (IndexNow/GSC) e validação de JSON-LD por rota.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link to="/admin/seo">Voltar ao SEO</Link>
            </Button>
            <Button onClick={refreshSitemaps} variant="outline" size="sm">
              <RefreshCcw className="w-4 h-4 mr-1" /> Atualizar
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid sm:grid-cols-4 gap-4 mb-6">
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{sitemaps.length}</div><div className="text-xs text-muted-foreground">Sitemaps</div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{okCount}/{sitemaps.length}</div><div className="text-xs text-muted-foreground">Sitemaps OK</div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{totalUrls.toLocaleString("pt-BR")}</div><div className="text-xs text-muted-foreground">URLs totais</div></CardContent></Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold flex items-center gap-2">
                {highCount > 0 && <Flame className="w-5 h-5 text-destructive" />}
                {highCount + medCount}
              </div>
              <div className="text-xs text-muted-foreground">Itens de atenção</div>
            </CardContent>
          </Card>
        </div>

        {/* Painel de prioridades */}
        <Card className="mb-8 border-secondary/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-secondary" />
              Painel de prioridades
            </CardTitle>
          </CardHeader>
          <CardContent>
            {priorities.length === 0 ? (
              <p className="text-sm text-muted-foreground">Tudo limpo. Rode "Validar rotas" para checagem completa.</p>
            ) : (
              <ul className="space-y-2">
                {priorities.slice(0, 12).map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Badge
                      className={
                        p.level === "high"
                          ? "bg-destructive/15 text-destructive"
                          : p.level === "medium"
                            ? "bg-amber-500/15 text-amber-700"
                            : "bg-muted text-muted-foreground"
                      }
                      variant="secondary"
                    >
                      {p.level.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground min-w-[64px]">{p.area}</span>
                    <span className="flex-1">{p.msg}</span>
                    {p.target && <code className="text-xs text-muted-foreground">{p.target}</code>}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Sitemaps */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Sitemaps</span>
              {lastRun && <span className="text-xs font-normal text-muted-foreground">Última verificação: {lastRun}</span>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sitemap</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">URLs</TableHead>
                    <TableHead className="text-right">Tamanho</TableHead>
                    <TableHead>Último lastmod</TableHead>
                    <TableHead className="text-right">Idade</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sitemaps.map((s) => (
                    <TableRow key={s.url}>
                      <TableCell className="font-mono text-xs">{s.url}</TableCell>
                      <TableCell>
                        {s.status === "loading" && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
                        {s.status === "ok" && <Badge variant="secondary" className="bg-green-500/15 text-green-700"><CheckCircle2 className="w-3 h-3 mr-1" />OK</Badge>}
                        {s.status === "error" && <Badge variant="destructive"><AlertCircle className="w-3 h-3 mr-1" />{s.error}</Badge>}
                      </TableCell>
                      <TableCell className="text-right">{s.urlCount ?? "—"}</TableCell>
                      <TableCell className="text-right">{fmtBytes(s.size)}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{s.lastmod || "—"}</TableCell>
                      <TableCell className={`text-right text-xs ${s.ageDays !== undefined && s.ageDays > SITEMAP_FRESH_WARN_DAYS ? "text-amber-700" : "text-muted-foreground"}`}>
                        {s.ageDays !== undefined ? `${s.ageDays}d` : "—"}
                      </TableCell>
                      <TableCell>
                        <Button asChild variant="ghost" size="sm">
                          <a href={s.url} target="_blank" rel="noopener"><ExternalLink className="w-3 h-3" /></a>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Reindex */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Reindexação (IndexNow + GSC)</span>
              <div className="flex gap-2">
                <Button
                  onClick={() => triggerReindex()}
                  disabled={reindexing}
                  size="sm"
                >
                  {reindexing ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <RefreshCcw className="w-4 h-4 mr-1" />}
                  Disparar {VALIDATE_ROUTES.length} URLs críticas
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  title="Abre o Search Console para inspecionar manualmente"
                >
                  <a
                    href={`https://search.google.com/search-console?resource_id=${encodeURIComponent(SITE)}`}
                    target="_blank"
                    rel="noopener"
                  >
                    <ExternalLink className="w-3 h-3 mr-1" /> Abrir GSC
                  </a>
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">
              Ping de IndexNow para Bing/Yandex. Para Google, use o link do GSC para Inspeção de URL nas rotas críticas.
              O histórico abaixo fica salvo no navegador (últimos {REINDEX_HISTORY_MAX} disparos).
            </p>
            <div className="flex flex-wrap gap-1 mb-4">
              {VALIDATE_ROUTES.map((r) => (
                <Badge key={r} variant="outline" className="font-mono text-xs">{r}</Badge>
              ))}
            </div>

            <div className="border-t pt-3">
              <div className="flex items-center gap-2 mb-2">
                <History className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-semibold">Histórico de disparos</span>
              </div>
              {history.length === 0 ? (
                <p className="text-xs text-muted-foreground">Nenhum disparo registrado neste navegador.</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Quando</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">URLs</TableHead>
                        <TableHead>Detalhe</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {history.map((h, i) => (
                        <TableRow key={i}>
                          <TableCell className="text-xs">{new Date(h.at).toLocaleString("pt-BR")}</TableCell>
                          <TableCell>
                            {h.ok
                              ? <Badge className="bg-green-500/15 text-green-700">OK</Badge>
                              : <Badge variant="destructive">Falhou</Badge>}
                          </TableCell>
                          <TableCell className="text-right">{h.count}</TableCell>
                          <TableCell className="text-xs text-muted-foreground truncate max-w-[320px]">
                            {h.error || h.paths.slice(0, 3).join(", ") + (h.paths.length > 3 ? `, +${h.paths.length - 3}` : "")}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Previews sociais (social-report v2) */}
        <SocialPreviewsSection />

        {/* JSON-LD */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2 flex-wrap">
              <span>Validação por rota</span>
              <div className="flex gap-2 items-center">
                <div className="relative">
                  <Search className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={routeFilter}
                    onChange={(e) => setRouteFilter(e.target.value)}
                    placeholder="Filtrar…"
                    className="text-xs border rounded pl-6 pr-2 py-1 bg-background w-44"
                  />
                </div>
                <Button onClick={runValidation} disabled={validating} size="sm" variant="outline">
                  {validating ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                  Validar rotas
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Verifica HTML estático: <code>title</code>, <code>description</code>, <code>canonical</code>, <code>og:image</code>, <code>twitter:image</code> e blocos <code>JSON-LD</code>.
              Schemas injetados via React (FAQPage, Breadcrumb) só aparecem após hidratação.
            </p>
            {routes.length === 0 ? (
              <p className="text-sm text-muted-foreground">Clique em "Validar rotas" para começar.</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rota</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Social</TableHead>
                      <TableHead>Schemas</TableHead>
                      <TableHead>Observações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRoutes.map((r) => (
                      <TableRow key={r.route}>
                        <TableCell className="font-mono text-xs">{r.route}</TableCell>
                        <TableCell>
                          {r.status === "loading" && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
                          {r.status === "ok" && <Badge className="bg-green-500/15 text-green-700">OK</Badge>}
                          {r.status === "warn" && <Badge variant="secondary" className="bg-amber-500/15 text-amber-700">Atenção</Badge>}
                          {r.status === "error" && <Badge variant="destructive">Erro</Badge>}
                        </TableCell>
                        <TableCell className="text-xs">
                          <div className="flex gap-1 flex-wrap">
                            <Badge variant="outline" className={r.hasCanonical ? "text-green-700" : "text-destructive"}>canonical</Badge>
                            <Badge variant="outline" className={r.hasOg ? "text-green-700" : "text-destructive"}>og</Badge>
                            <Badge variant="outline" className={r.hasTwitter ? "text-green-700" : "text-destructive"}>tw</Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {r.schemas.length === 0
                              ? <span className="text-xs text-muted-foreground">—</span>
                              : r.schemas.map((s, i) => <Badge key={i} variant="outline" className="text-xs">{s}</Badge>)}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{r.notes.join(" · ") || "—"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
};

export default SeoStatusPanel;
