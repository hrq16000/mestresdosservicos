import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, AlertCircle, RefreshCcw, ExternalLink, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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

type SitemapInfo = {
  url: string;
  status: "ok" | "error" | "loading";
  urlCount?: number;
  lastmod?: string;
  size?: number;
  error?: string;
};

type RouteValidation = {
  route: string;
  status: "ok" | "warn" | "error" | "loading";
  schemas: string[];
  notes: string[];
};

function fmtBytes(n?: number) {
  if (!n) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

async function fetchSitemap(url: string): Promise<SitemapInfo> {
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) return { url, status: "error", error: `HTTP ${r.status}` };
    const text = await r.text();
    const urlCount = (text.match(/<loc>/g) || []).length;
    const lastmodMatches = Array.from(text.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map((m) => m[1]);
    const lastmod = lastmodMatches.sort().slice(-1)[0];
    return { url, status: "ok", urlCount, lastmod, size: text.length };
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
      } catch (e: any) {
        notes.push("JSON-LD inválido");
      }
    }
    if (!html.match(/<title>[^<]+<\/title>/i)) notes.push("sem <title>");
    if (!html.match(/<meta[^>]+name=["']description["']/i)) notes.push("sem meta description");
    if (!html.match(/<link[^>]+rel=["']canonical["']/i)) notes.push("sem canonical");
    const status: RouteValidation["status"] = notes.length > 0 ? "warn" : schemas.length > 0 ? "ok" : "warn";
    if (schemas.length === 0) notes.push("nenhum JSON-LD no HTML estático (injetado via React)");
    return { route, status, schemas, notes };
  } catch (e: any) {
    return { route, status: "error", schemas: [], notes: [e?.message || "erro"] };
  }
}

const SeoStatusPanel = () => {
  const [sitemaps, setSitemaps] = useState<SitemapInfo[]>(SITEMAPS.map((url) => ({ url, status: "loading" as const })));
  const [routes, setRoutes] = useState<RouteValidation[]>([]);
  const [reindexing, setReindexing] = useState(false);
  const [validating, setValidating] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);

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
      setRoutes([...results, ...VALIDATE_ROUTES.slice(results.length).map((route) => ({ route, status: "loading" as const, schemas: [], notes: [] }))]);
    }
    setRoutes(results);
    setValidating(false);
  };

  const triggerReindex = async () => {
    setReindexing(true);
    try {
      const paths = VALIDATE_ROUTES;
      const { error } = await supabase.functions.invoke("indexnow-ping", { body: { paths } });
      if (error) throw error;
      toast.success(`IndexNow disparado para ${paths.length} URLs`);
    } catch (e: any) {
      toast.error(e?.message || "Falha ao disparar IndexNow");
    } finally {
      setReindexing(false);
    }
  };

  useEffect(() => {
    refreshSitemaps();
  }, []);

  const totalUrls = sitemaps.reduce((s, x) => s + (x.urlCount || 0), 0);
  const okCount = sitemaps.filter((s) => s.status === "ok").length;

  return (
    <>
      <Helmet>
        <title>SEO Status — Painel</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 py-10 max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold">SEO Status</h1>
            <p className="text-muted-foreground text-sm">Sitemaps, reindexação e validação de schemas por rota.</p>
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

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{sitemaps.length}</div><div className="text-xs text-muted-foreground">Sitemaps monitorados</div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{okCount}/{sitemaps.length}</div><div className="text-xs text-muted-foreground">OK</div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{totalUrls.toLocaleString("pt-BR")}</div><div className="text-xs text-muted-foreground">URLs totais</div></CardContent></Card>
        </div>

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

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Reindexação (IndexNow)</span>
              <Button onClick={triggerReindex} disabled={reindexing} size="sm">
                {reindexing ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <RefreshCcw className="w-4 h-4 mr-1" />}
                Disparar para {VALIDATE_ROUTES.length} URLs
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-2">Envia ping ao Bing/Yandex via IndexNow para as rotas críticas listadas abaixo.</p>
            <div className="flex flex-wrap gap-1">
              {VALIDATE_ROUTES.map((r) => (
                <Badge key={r} variant="outline" className="font-mono text-xs">{r}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Validação de JSON-LD</span>
              <Button onClick={runValidation} disabled={validating} size="sm" variant="outline">
                {validating ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <CheckCircle2 className="w-4 h-4 mr-1" />}
                Validar rotas
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Verifica HTML estático de cada rota: <code>title</code>, <code>meta description</code>, <code>canonical</code> e blocos <code>JSON-LD</code>.
              Schemas injetados via React (FAQPage, Breadcrumb) só aparecem após hidratação — esperado.
            </p>
            {routes.length === 0 ? (
              <p className="text-sm text-muted-foreground">Clique em "Validar rotas" para começar.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rota</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Schemas</TableHead>
                    <TableHead>Observações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {routes.map((r) => (
                    <TableRow key={r.route}>
                      <TableCell className="font-mono text-xs">{r.route}</TableCell>
                      <TableCell>
                        {r.status === "loading" && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
                        {r.status === "ok" && <Badge className="bg-green-500/15 text-green-700">OK</Badge>}
                        {r.status === "warn" && <Badge variant="secondary" className="bg-amber-500/15 text-amber-700">Atenção</Badge>}
                        {r.status === "error" && <Badge variant="destructive">Erro</Badge>}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {r.schemas.length === 0 ? <span className="text-xs text-muted-foreground">—</span> : r.schemas.map((s, i) => <Badge key={i} variant="outline" className="text-xs">{s}</Badge>)}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{r.notes.join(" · ") || "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
};

export default SeoStatusPanel;