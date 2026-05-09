import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, ExternalLink, AlertCircle, Search, BarChart3, Globe, Save, Trash2, Play, Activity, FileWarning } from "lucide-react";
import { PRERENDER_ROUTES } from "@/seo/routesManifest";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const SITE = "https://mestredosservicos.com.br";
const GSC = `https://search.google.com/search-console?resource_id=sc-domain%3Amestredosservicos.com.br`;

const SITEMAPS = [
  "/sitemap-index.xml",
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-neighborhoods.xml",
  "/sitemap-blog.xml",
  "/sitemap-tecnicos.xml",
  "/sitemap-eletronicos.xml",
  "/sitemap-construcao.xml",
  "/sitemap-premium.xml",
];

const CHECKLIST: { label: string; gsc: string }[] = [
  { label: "Re-enviar sitemap-index.xml no Search Console", gsc: `${GSC}&id=sitemaps` },
  { label: "Verificar Cobertura: páginas indexadas vs descobertas", gsc: `${GSC}&id=indexing` },
  { label: "Conferir Core Web Vitals (LCP, INP, CLS)", gsc: `${GSC}&id=core-web-vitals` },
  { label: "Monitorar Discover - cliques e impressões", gsc: `${GSC}&id=discover` },
  { label: "Validar Rich Results: Article, FAQ, LocalBusiness", gsc: "https://search.google.com/test/rich-results?url=" + encodeURIComponent(SITE) },
  { label: "Conferir cobertura mobile (mobile-first index)", gsc: `${GSC}&id=mobile-usability` },
];

const SeoPanel = () => {
  const [sitemaps, setSitemaps] = useState<Record<string, "ok" | "fail" | "loading">>({});
  const [overrides, setOverrides] = useState<Record<string, OverrideRow>>({});
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<OverrideRow>>({});
  const [validation, setValidation] = useState<ValidationIssue[] | null>(null);
  const [validating, setValidating] = useState(false);
  const [lhRuns, setLhRuns] = useState<LhRow[]>([]);
  const [lhBusy, setLhBusy] = useState(false);

  useEffect(() => {
    SITEMAPS.forEach((p) => {
      setSitemaps((s) => ({ ...s, [p]: "loading" }));
      fetch(p, { method: "HEAD" })
        .then((r) => setSitemaps((s) => ({ ...s, [p]: r.ok ? "ok" : "fail" })))
        .catch(() => setSitemaps((s) => ({ ...s, [p]: "fail" })));
    });
  }, []);

  const loadOverrides = useCallback(async () => {
    const { data } = await supabase.from("seo_overrides").select("*");
    if (data) {
      const map: Record<string, OverrideRow> = {};
      for (const r of data as OverrideRow[]) map[r.path] = r;
      setOverrides(map);
    }
  }, []);

  const loadLighthouse = useCallback(async () => {
    const { data } = await supabase
      .from("lighthouse_runs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (data) setLhRuns(data as LhRow[]);
  }, []);

  useEffect(() => {
    loadOverrides();
    loadLighthouse();
  }, [loadOverrides, loadLighthouse]);

  const startEdit = (path: string) => {
    setEditing(path);
    const o = overrides[path];
    const fallback = PRERENDER_ROUTES.find((r) => r.path === path);
    setDraft({
      path,
      title: o?.title ?? fallback?.title ?? "",
      description: o?.description ?? fallback?.description ?? "",
      keywords: o?.keywords ?? fallback?.keywords ?? "",
      og_image: o?.og_image ?? fallback?.ogImage ?? "",
    });
  };

  const saveDraft = async () => {
    if (!editing) return;
    const payload = {
      path: editing,
      title: draft.title?.trim() || null,
      description: draft.description?.trim() || null,
      keywords: draft.keywords?.trim() || null,
      og_image: draft.og_image?.trim() || null,
    };
    const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
    if (error) toast.error("Falha ao salvar: " + error.message);
    else {
      toast.success("Override salvo. Aplicado no próximo build.");
      setEditing(null);
      loadOverrides();
    }
  };

  const removeOverride = async (path: string) => {
    const { error } = await supabase.from("seo_overrides").delete().eq("path", path);
    if (error) toast.error(error.message);
    else {
      toast.success("Override removido.");
      loadOverrides();
    }
  };

  const runValidation = () => {
    setValidating(true);
    const issues: ValidationIssue[] = [];
    const REQUIRED: Record<string, string[]> = {
      Article: ["headline", "image", "datePublished", "author"],
      FAQPage: ["mainEntity"],
      BreadcrumbList: ["itemListElement"],
      LocalBusiness: ["name", "address", "telephone"],
      Service: ["name", "provider"],
    };
    for (const route of PRERENDER_ROUTES) {
      const o = overrides[route.path];
      const title = o?.title || route.title;
      const desc = o?.description || route.description;
      if (!title || title.length < 10) issues.push({ path: route.path, type: "meta", level: "error", message: "title curto" });
      if (title && title.length > 70) issues.push({ path: route.path, type: "meta", level: "warn", message: `title ${title.length} chars` });
      if (!desc || desc.length < 50) issues.push({ path: route.path, type: "meta", level: "error", message: "description curta" });
      if (desc && desc.length > 165) issues.push({ path: route.path, type: "meta", level: "warn", message: `description ${desc.length} chars` });
      for (const schema of route.schemas ?? []) {
        const ts = schema["@type"];
        const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
        for (const t of types as string[]) {
          for (const f of REQUIRED[t] ?? []) {
            const v = (schema as Record<string, unknown>)[f];
            if (v == null || (Array.isArray(v) && v.length === 0)) {
              issues.push({ path: route.path, type: t, level: "error", message: `falta "${f}"` });
            }
          }
        }
      }
    }
    setValidation(issues);
    setValidating(false);
    const errs = issues.filter((i) => i.level === "error").length;
    if (errs === 0) toast.success(`Validação OK (${issues.length} avisos)`);
    else toast.error(`${errs} erro(s) de schema encontrados`);
  };

  const runLighthouse = async () => {
    setLhBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("lighthouse-run", {
        body: { strategy: "mobile" },
      });
      if (error) throw error;
      toast.success(`Lighthouse executado em ${data?.results?.length ?? 0} URL(s)`);
      loadLighthouse();
    } catch (e) {
      toast.error("Falha: " + (e as Error).message);
    } finally {
      setLhBusy(false);
    }
  };

  const stats = useMemo(() => {
    const total = PRERENDER_ROUTES.length;
    const blog = PRERENDER_ROUTES.filter((r) => r.path.startsWith("/blog/")).length;
    const bairros = PRERENDER_ROUTES.filter((r) => r.path.startsWith("/bairro/") || r.path.includes("-curitiba") || r.path.includes("-sao-jose") || r.path.includes("-pinhais") || r.path.includes("-colombo") || r.path.includes("-araucaria") || r.path.includes("-campo-largo")).length;
    return { total, blog, bairros };
  }, []);

  const filteredRoutes = useMemo(
    () => PRERENDER_ROUTES.filter((r) => !filter || r.path.toLowerCase().includes(filter.toLowerCase()) || r.title.toLowerCase().includes(filter.toLowerCase())),
    [filter],
  );

  const lhByUrl = useMemo(() => {
    const m: Record<string, LhRow[]> = {};
    for (const r of lhRuns) (m[r.url] ??= []).push(r);
    return m;
  }, [lhRuns]);

  return (
    <>
      <Helmet>
        <title>Painel SEO | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main className="container mx-auto px-4 py-10 space-y-6">
        <div>
          <Link to="/admin" className="text-sm text-muted-foreground hover:underline">← Voltar ao painel</Link>
          <h1 className="text-3xl font-bold mt-2">Painel SEO &amp; Discover</h1>
          <p className="text-muted-foreground">Editor de metadados, validação JSON-LD, sitemaps automáticos e Core Web Vitals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><BarChart3 className="h-4 w-4" />Rotas pré-renderizadas</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.total}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><Search className="h-4 w-4" />Artigos do blog</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.blog}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm flex items-center gap-2"><Globe className="h-4 w-4" />Páginas locais (cidades/bairros)</CardTitle></CardHeader><CardContent className="text-3xl font-bold">{stats.bairros}</CardContent></Card>
        </div>

        <Tabs defaultValue="editor" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="editor">Editor</TabsTrigger>
            <TabsTrigger value="validation">Validação</TabsTrigger>
            <TabsTrigger value="lighthouse">CWV / Lighthouse</TabsTrigger>
            <TabsTrigger value="sitemaps">Sitemaps</TabsTrigger>
          </TabsList>

          <TabsContent value="editor" className="space-y-4 pt-4">
            <Card>
              <CardHeader>
                <CardTitle>Editor de title &amp; meta description</CardTitle>
                <p className="text-sm text-muted-foreground">Personalize SEO de qualquer rota. Aplicado na próxima build (pré-render).</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Filtrar por path ou título..." value={filter} onChange={(e) => setFilter(e.target.value)} />
                <div className="max-h-[500px] overflow-y-auto space-y-1 border rounded-md">
                  {filteredRoutes.map((r) => {
                    const has = !!overrides[r.path];
                    return (
                      <div key={r.path} className="flex items-center justify-between gap-2 px-3 py-2 border-b last:border-0 hover:bg-accent/50">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-mono truncate">{r.path}</div>
                          <div className="text-xs text-muted-foreground truncate">{overrides[r.path]?.title || r.title}</div>
                        </div>
                        {has && <Badge variant="secondary">custom</Badge>}
                        <Button size="sm" variant="outline" onClick={() => startEdit(r.path)}>Editar</Button>
                        {has && (
                          <Button size="sm" variant="ghost" onClick={() => removeOverride(r.path)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {editing && (
              <Card>
                <CardHeader><CardTitle className="text-base">Editar: <code>{editing}</code></CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <label className="text-xs font-medium">Title (~60 chars)</label>
                    <Input value={draft.title ?? ""} maxLength={80} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} />
                    <div className="text-xs text-muted-foreground mt-1">{(draft.title || "").length} chars</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium">Meta description (~155 chars)</label>
                    <Textarea value={draft.description ?? ""} maxLength={200} onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))} />
                    <div className="text-xs text-muted-foreground mt-1">{(draft.description || "").length} chars</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium">Keywords (opcional)</label>
                    <Input value={draft.keywords ?? ""} onChange={(e) => setDraft((d) => ({ ...d, keywords: e.target.value }))} />
                  </div>
                  <div>
                    <label className="text-xs font-medium">OG image URL (1200x630, JPG/WebP real)</label>
                    <Input value={draft.og_image ?? ""} onChange={(e) => setDraft((d) => ({ ...d, og_image: e.target.value }))} />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={saveDraft}><Save className="h-4 w-4 mr-1" />Salvar</Button>
                    <Button variant="ghost" onClick={() => setEditing(null)}>Cancelar</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="validation" className="space-y-4 pt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Validação JSON-LD &amp; Rich Results</CardTitle>
                  <p className="text-sm text-muted-foreground">Valida campos obrigatórios de Article, FAQPage, LocalBusiness, Service, BreadcrumbList.</p>
                </div>
                <Button onClick={runValidation} disabled={validating}>
                  <Play className="h-4 w-4 mr-1" />Rodar validação
                </Button>
              </CardHeader>
              <CardContent>
                {validation === null && <p className="text-sm text-muted-foreground">Clique em "Rodar validação" para iniciar.</p>}
                {validation && validation.length === 0 && (
                  <div className="flex items-center gap-2 text-green-600"><CheckCircle2 className="h-5 w-5" />Todos os schemas válidos.</div>
                )}
                {validation && validation.length > 0 && (
                  <div className="space-y-1 max-h-[500px] overflow-y-auto">
                    {validation.map((i, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm border-b py-1">
                        <FileWarning className={"h-4 w-4 mt-0.5 shrink-0 " + (i.level === "error" ? "text-destructive" : "text-amber-500")} />
                        <code className="text-xs">{i.path}</code>
                        <span className="text-xs text-muted-foreground">{i.type}</span>
                        <span className="text-xs">{i.message}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 text-xs text-muted-foreground">
                  Para validação oficial, use o <a className="underline" target="_blank" rel="noreferrer" href="https://search.google.com/test/rich-results">Rich Results Test</a> com a URL de uma rota pré-renderizada.
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lighthouse" className="space-y-4 pt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5" />Core Web Vitals (PageSpeed Insights)</CardTitle>
                  <p className="text-sm text-muted-foreground">Captura LCP, INP, CLS e Performance/SEO score sem precisar do Search Console.</p>
                </div>
                <Button onClick={runLighthouse} disabled={lhBusy}><Play className="h-4 w-4 mr-1" />{lhBusy ? "Rodando..." : "Rodar agora"}</Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.keys(lhByUrl).length === 0 && <p className="text-sm text-muted-foreground">Sem execuções ainda.</p>}
                {Object.entries(lhByUrl).map(([url, runs]) => {
                  const latest = runs[0];
                  const prev = runs[1];
                  const delta = (n: keyof LhRow) => prev && latest[n] != null && prev[n] != null ? Number(latest[n]) - Number(prev[n]) : null;
                  const fmt = (v: number | null | undefined, suffix = "") => (v == null ? "—" : Math.round(Number(v)) + suffix);
                  return (
                    <div key={url} className="border rounded-lg p-3">
                      <div className="text-sm font-mono truncate mb-2">{url}</div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
                        <Metric label="Performance" value={fmt(latest.performance_score)} delta={delta("performance_score")} positiveIsGood />
                        <Metric label="SEO" value={fmt(latest.seo_score)} delta={delta("seo_score")} positiveIsGood />
                        <Metric label="LCP" value={fmt(latest.lcp_ms, "ms")} delta={delta("lcp_ms")} positiveIsGood={false} />
                        <Metric label="INP" value={fmt(latest.inp_ms, "ms")} delta={delta("inp_ms")} positiveIsGood={false} />
                        <Metric label="CLS" value={latest.cls != null ? Number(latest.cls).toFixed(3) : "—"} delta={delta("cls")} positiveIsGood={false} />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">Últimas {runs.length} execuções</div>
                    </div>
                  );
                })}
                <div className="text-xs text-muted-foreground">
                  💡 Dica: para alertas automáticos, agende esta função via cron (ex.: diário). Use a tabela <code>lighthouse_runs</code> para gráficos.
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sitemaps" className="space-y-4 pt-4">
        <Card>
          <CardHeader><CardTitle>Sitemaps publicados</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {SITEMAPS.map((p) => (
              <div key={p} className="flex items-center justify-between border-b py-2">
                <a href={p} target="_blank" rel="noreferrer" className="text-sm font-mono hover:underline flex items-center gap-2">
                  {SITE}{p} <ExternalLink className="h-3 w-3" />
                </a>
                <Badge variant={sitemaps[p] === "ok" ? "default" : sitemaps[p] === "fail" ? "destructive" : "secondary"}>
                  {sitemaps[p] === "ok" ? "OK" : sitemaps[p] === "fail" ? "Falha" : "Verificando..."}
                </Badge>
              </div>
            ))}
            <p className="text-xs text-muted-foreground pt-2">Sitemaps são reconstruídos automaticamente a cada build a partir do manifesto. Configure <code>INDEXNOW_KEY</code> para ping automático no Bing/Yandex.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Checklist Search Console</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {CHECKLIST.map((c) => (
              <a key={c.label} href={c.gsc} target="_blank" rel="noreferrer" className="flex items-center justify-between border rounded-lg p-3 hover:bg-accent transition">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-sm">{c.label}</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </a>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><AlertCircle className="h-5 w-5 text-amber-500" />Monitoramento automático</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Para alertas automáticos de cobertura/Core Web Vitals/Discover é necessário conectar a API do Search Console via OAuth (Google Cloud + edge function).</p>
            <p>Por ora, configure as <strong>notificações por e-mail</strong> direto no Search Console: <em>Configurações → Usuários e permissões → E-mails de status</em>.</p>
            <Button asChild variant="outline" size="sm" className="mt-2">
              <a href={GSC} target="_blank" rel="noreferrer">Abrir Search Console <ExternalLink className="h-3 w-3 ml-1" /></a>
            </Button>
          </CardContent>
        </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </>
  );
};

export default SeoPanel;

interface OverrideRow {
  path: string;
  title: string | null;
  description: string | null;
  keywords: string | null;
  og_image: string | null;
}
interface ValidationIssue {
  path: string;
  type: string;
  level: "error" | "warn";
  message: string;
}
interface LhRow {
  url: string;
  performance_score: number | null;
  seo_score: number | null;
  lcp_ms: number | null;
  inp_ms: number | null;
  cls: number | null;
  created_at: string;
}

function Metric({ label, value, delta, positiveIsGood }: { label: string; value: string; delta: number | null; positiveIsGood: boolean }) {
  let color = "text-muted-foreground";
  if (delta != null && delta !== 0) {
    const better = positiveIsGood ? delta > 0 : delta < 0;
    color = better ? "text-green-600" : "text-destructive";
  }
  return (
    <div className="border rounded p-2">
      <div className="text-[10px] uppercase text-muted-foreground">{label}</div>
      <div className="text-base font-bold">{value}</div>
      {delta != null && delta !== 0 && (
        <div className={`text-[10px] ${color}`}>{delta > 0 ? "+" : ""}{Math.round(delta * 1000) / 1000}</div>
      )}
    </div>
  );
}