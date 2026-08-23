import { invokeFunction } from "@/lib/invokeFunction";
import { Helmet } from "@/lib/helmet-compat";
import { useEffect, useMemo, useState, useCallback } from "react";
import { Link } from "@/lib/router-compat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2, ExternalLink, AlertCircle, Search, BarChart3, Globe, Save, Trash2, Play, Activity, FileWarning, Download, Upload, History, RotateCcw, Eye, Gauge, ShieldCheck } from "lucide-react";
import { PRERENDER_ROUTES } from "@/seo/routesManifest";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const SITE = "https://www.mestredosservicos.com.br";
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
  const [versions, setVersions] = useState<VersionRow[]>([]);
  const [historyPath, setHistoryPath] = useState<string | null>(null);
  const [buildReport, setBuildReport] = useState<BuildReport | null>(null);
  const [inspectPath, setInspectPath] = useState<string | null>(null);
  const [inspectLhBusy, setInspectLhBusy] = useState(false);
  const [resourceCheck, setResourceCheck] = useState<{
    busy: boolean;
    results: { url: string; type: "page" | "image" | "script"; ok: boolean | null; status?: number; error?: string }[];
  }>({ busy: false, results: [] });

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

  const loadBuildReport = useCallback(async () => {
    // Try DB first (posted by build), fall back to static JSON in /public
    const { data } = await supabase
      .from("seo_validation_reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1);
    if (data && data.length) {
      const r = data[0] as unknown as { created_at: string; total_routes: number; total_schemas: number; errors_count: number; warnings_count: number; issues: ValidationIssue[] };
      setBuildReport({ createdAt: r.created_at, totalRoutes: r.total_routes, totalSchemas: r.total_schemas, errors: r.errors_count, warnings: r.warnings_count, issues: r.issues, source: "db" });
      return;
    }
    try {
      const r = await fetch("/seo-validation-report.json", { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        setBuildReport({
          createdAt: j.generatedAt,
          totalRoutes: j.totalRoutes,
          totalSchemas: j.totalSchemas,
          errors: j.issues.filter((i: ValidationIssue) => i.level === "error").length,
          warnings: j.issues.filter((i: ValidationIssue) => i.level === "warn").length,
          issues: j.issues,
          source: "build-json",
        });
      }
    } catch { /* none */ }
  }, []);

  useEffect(() => {
    loadOverrides();
    loadLighthouse();
    loadBuildReport();
  }, [loadOverrides, loadLighthouse, loadBuildReport]);

  const pingIndexNow = async (paths: string[]) => {
    try {
      await supabase.functions.invoke("indexnow-ping", { body: { paths } });
    } catch (e) {
      console.warn("IndexNow ping failed", e);
    }
  };

  const openHistory = async (path: string) => {
    setHistoryPath(path);
    const { data } = await supabase
      .from("seo_override_versions")
      .select("*")
      .eq("path", path)
      .order("changed_at", { ascending: false })
      .limit(20);
    setVersions((data ?? []) as VersionRow[]);
  };

  const revertTo = async (v: VersionRow) => {
    const payload = {
      path: v.path,
      title: v.title,
      description: v.description,
      keywords: v.keywords,
      og_image: v.og_image,
    };
    const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
    if (error) return toast.error(error.message);
    toast.success("Versão restaurada.");
    pingIndexNow([v.path]);
    loadOverrides();
    openHistory(v.path);
  };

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
      pingIndexNow([editing]);
      setEditing(null);
      loadOverrides();
    }
  };

  const removeOverride = async (path: string) => {
    const { error } = await supabase.from("seo_overrides").delete().eq("path", path);
    if (error) toast.error(error.message);
    else {
      toast.success("Override removido.");
      pingIndexNow([path]);
      loadOverrides();
    }
  };

  // --- Aprovação de metadados ---------------------------------------------
  const approveRoute = async (path: string) => {
    const route = PRERENDER_ROUTES.find((r) => r.path === path);
    if (!route) return;
    const o = overrides[path];
    const { data: ses } = await supabase.auth.getUser();
    const payload = {
      path,
      title: o?.title ?? route.title,
      description: o?.description ?? route.description,
      keywords: o?.keywords ?? route.keywords ?? null,
      og_image: o?.og_image ?? route.ogImage ?? null,
      approved_at: new Date().toISOString(),
      approved_by: ses.user?.id ?? null,
    };
    const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
    if (error) return toast.error(error.message);
    toast.success("Metadados aprovados e travados para o build.");
    loadOverrides();
  };

  const unapproveRoute = async (path: string) => {
    const { error } = await supabase
      .from("seo_overrides")
      .update({ approved_at: null, approved_by: null })
      .eq("path", path);
    if (error) return toast.error(error.message);
    toast.success("Aprovação removida.");
    loadOverrides();
  };

  const approveAllValid = async () => {
    // Aprova rotas sem erro de validação que ainda não estão aprovadas.
    const issues = validation ?? [];
    const errPaths = new Set(issues.filter((i) => i.level === "error").map((i) => i.path));
    const targets = PRERENDER_ROUTES.filter(
      (r) => !errPaths.has(r.path) && !overrides[r.path]?.approved_at,
    );
    if (!targets.length) return toast.message("Nada a aprovar (rode a validação primeiro).");
    const { data: ses } = await supabase.auth.getUser();
    const now = new Date().toISOString();
    const payload = targets.map((r) => {
      const o = overrides[r.path];
      return {
        path: r.path,
        title: o?.title ?? r.title,
        description: o?.description ?? r.description,
        keywords: o?.keywords ?? r.keywords ?? null,
        og_image: o?.og_image ?? r.ogImage ?? null,
        approved_at: now,
        approved_by: ses.user?.id ?? null,
      };
    });
    const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
    if (error) return toast.error(error.message);
    toast.success(`${payload.length} rota(s) aprovada(s).`);
    loadOverrides();
  };

  const runLighthouseFor = async (path: string) => {
    setInspectLhBusy(true);
    try {
      const url = `${SITE}${path === "/" ? "" : path}`;
      const { error } = await invokeFunction("lighthouse-run", {
        body: { urls: [url], strategy: "mobile" },
      });
      if (error) throw error;
      toast.success("Lighthouse executado para esta rota.");
      await loadLighthouse();
    } catch (e) {
      toast.error("Falha: " + (e as Error).message);
    } finally {
      setInspectLhBusy(false);
    }
  };

  const exportCsv = () => {
    const header = "path,title,description,keywords,og_image";
    const esc = (v: string | null | undefined) =>
      v == null ? "" : `"${String(v).replace(/"/g, '""')}"`;
    const rows = PRERENDER_ROUTES.map((r) => {
      const o = overrides[r.path];
      return [r.path, o?.title ?? "", o?.description ?? "", o?.keywords ?? "", o?.og_image ?? ""]
        .map(esc)
        .join(",");
    });
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-overrides-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importCsv = async (file: File) => {
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (!lines.length) return toast.error("CSV vazio");
    // Parse header
    const parseRow = (line: string): string[] => {
      const out: string[] = [];
      let cur = "";
      let inQ = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (inQ) {
          if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
          else if (c === '"') inQ = false;
          else cur += c;
        } else {
          if (c === ",") { out.push(cur); cur = ""; }
          else if (c === '"') inQ = true;
          else cur += c;
        }
      }
      out.push(cur);
      return out;
    };
    const header = parseRow(lines[0]).map((h) => h.trim().toLowerCase());
    const idx = (k: string) => header.indexOf(k);
    const iPath = idx("path");
    if (iPath < 0) return toast.error("CSV precisa de coluna 'path'");
    const iTitle = idx("title"), iDesc = idx("description"), iKw = idx("keywords"), iOg = idx("og_image");
    const rows = lines.slice(1).map(parseRow);
    const payload = rows
      .filter((r) => r[iPath]?.trim())
      .map((r) => ({
        path: r[iPath].trim(),
        title: iTitle >= 0 ? (r[iTitle]?.trim() || null) : null,
        description: iDesc >= 0 ? (r[iDesc]?.trim() || null) : null,
        keywords: iKw >= 0 ? (r[iKw]?.trim() || null) : null,
        og_image: iOg >= 0 ? (r[iOg]?.trim() || null) : null,
      }))
      .filter((p) => p.title || p.description || p.keywords || p.og_image);
    if (!payload.length) return toast.error("Nenhuma linha com conteúdo para importar");
    const { error } = await supabase.from("seo_overrides").upsert(payload, { onConflict: "path" });
    if (error) return toast.error(error.message);
    toast.success(`${payload.length} override(s) importado(s)`);
    pingIndexNow(payload.map((p) => p.path));
    loadOverrides();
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
      const { data, error } = await invokeFunction("lighthouse-run", {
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

  const lhSuggestions = (lh: LhRow): { metric: string; level: "ok" | "warn" | "bad"; tip: string }[] => {
    const out: { metric: string; level: "ok" | "warn" | "bad"; tip: string }[] = [];
    const lcp = Number(lh.lcp_ms ?? 0);
    if (lcp) {
      if (lcp <= 2500) out.push({ metric: "LCP", level: "ok", tip: `Bom (${Math.round(lcp)}ms ≤ 2500ms).` });
      else if (lcp <= 4000) out.push({ metric: "LCP", level: "warn", tip: `Atenção (${Math.round(lcp)}ms). Pré-carregue a imagem do hero (rel=preload), use WebP/AVIF e width/height explícitos.` });
      else out.push({ metric: "LCP", level: "bad", tip: `Crítico (${Math.round(lcp)}ms). Reduza tamanho da imagem hero, use fetchpriority="high", remova fontes web bloqueantes.` });
    }
    const inp = Number(lh.inp_ms ?? 0);
    if (inp) {
      if (inp <= 200) out.push({ metric: "INP", level: "ok", tip: `Bom (${Math.round(inp)}ms ≤ 200ms).` });
      else if (inp <= 500) out.push({ metric: "INP", level: "warn", tip: `Atenção (${Math.round(inp)}ms). Quebre tarefas longas em setTimeout/requestIdleCallback, evite re-renders globais.` });
      else out.push({ metric: "INP", level: "bad", tip: `Crítico (${Math.round(inp)}ms). Reduza JS de terceiros, use code-splitting e React.memo nos componentes pesados.` });
    }
    const cls = Number(lh.cls ?? 0);
    if (cls != null) {
      if (cls <= 0.1) out.push({ metric: "CLS", level: "ok", tip: `Bom (${cls.toFixed(3)} ≤ 0.1).` });
      else if (cls <= 0.25) out.push({ metric: "CLS", level: "warn", tip: `Atenção (${cls.toFixed(3)}). Defina width/height em <img> e reserve espaço para anúncios/embeds.` });
      else out.push({ metric: "CLS", level: "bad", tip: `Crítico (${cls.toFixed(3)}). Fontes web sem font-display:swap e imagens sem dimensão são as causas mais comuns.` });
    }
    const perf = Number(lh.performance_score ?? 0);
    if (perf) {
      if (perf >= 90) out.push({ metric: "Performance", level: "ok", tip: `Excelente (${Math.round(perf)}).` });
      else if (perf >= 50) out.push({ metric: "Performance", level: "warn", tip: `Pode melhorar (${Math.round(perf)}). Comprima imagens, faça tree-shaking e ative HTTP/2.` });
      else out.push({ metric: "Performance", level: "bad", tip: `Baixo (${Math.round(perf)}). Audite bundle, JS de terceiros e cache de imagens.` });
    }
    const seo = Number(lh.seo_score ?? 0);
    if (seo) {
      if (seo >= 95) out.push({ metric: "SEO", level: "ok", tip: `Excelente (${Math.round(seo)}).` });
      else if (seo >= 80) out.push({ metric: "SEO", level: "warn", tip: `Verifique meta description, canonical e títulos.` });
      else out.push({ metric: "SEO", level: "bad", tip: `Baixo. Confira robots, links internos, headings e descrições.` });
    }
    return out;
  };

  const exportInspectorCsv = (path: string) => {
    const route = PRERENDER_ROUTES.find((r) => r.path === path);
    if (!route) return;
    const o = overrides[path];
    const fullUrl = `${SITE}${path === "/" ? "" : path}`;
    const lh = lhRuns.find((r) => r.url === fullUrl);
    const rows: string[][] = [
      ["campo", "valor"],
      ["path", path],
      ["url", fullUrl],
      ["title", o?.title || route.title],
      ["description", o?.description || route.description],
      ["og_image", o?.og_image || route.ogImage || ""],
      ["schemas", String(route.schemas?.length ?? 0)],
      ["lh_performance", String(lh?.performance_score ?? "")],
      ["lh_seo", String(lh?.seo_score ?? "")],
      ["lh_lcp_ms", String(lh?.lcp_ms ?? "")],
      ["lh_inp_ms", String(lh?.inp_ms ?? "")],
      ["lh_cls", String(lh?.cls ?? "")],
    ];
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const csv = rows.map((r) => r.map(esc).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-${path.replace(/\//g, "_") || "root"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportInspectorPdf = (path: string) => {
    const route = PRERENDER_ROUTES.find((r) => r.path === path);
    if (!route) return;
    const o = overrides[path];
    const fullUrl = `${SITE}${path === "/" ? "" : path}`;
    const lh = lhRuns.find((r) => r.url === fullUrl);
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>SEO ${path}</title>
      <style>body{font-family:system-ui;padding:24px;color:#111}h1{margin:0 0 4px}h2{margin-top:24px;border-bottom:1px solid #ddd;padding-bottom:4px}pre{background:#f5f5f5;padding:12px;border-radius:6px;overflow:auto;font-size:11px}.k{color:#666;font-size:12px}.row{margin:4px 0}.bad{color:#b00020}.warn{color:#b45309}.ok{color:#15803d}</style></head>
      <body>
        <h1>Inspetor SEO</h1><div class="k">${fullUrl}</div>
        <h2>Metadados</h2>
        <div class="row"><b>Title:</b> ${(o?.title || route.title).replace(/</g, "&lt;")}</div>
        <div class="row"><b>Description:</b> ${(o?.description || route.description).replace(/</g, "&lt;")}</div>
        <div class="row"><b>OG image:</b> ${(o?.og_image || route.ogImage || "—")}</div>
        <h2>Lighthouse</h2>
        ${lh ? `
          <div class="row">Performance: ${lh.performance_score} | SEO: ${lh.seo_score}</div>
          <div class="row">LCP: ${lh.lcp_ms}ms | INP: ${lh.inp_ms}ms | CLS: ${lh.cls}</div>
          ${lhSuggestions(lh).map((s) => `<div class="row ${s.level}"><b>${s.metric}:</b> ${s.tip}</div>`).join("")}
        ` : "<div>Sem execução de Lighthouse.</div>"}
        <h2>JSON-LD (${route.schemas?.length ?? 0})</h2>
        ${(route.schemas ?? []).map((s) => `<pre>${JSON.stringify(s, null, 2).replace(/</g, "&lt;")}</pre>`).join("")}
      </body></html>`;
    const w = window.open("", "_blank");
    if (!w) return toast.error("Pop-up bloqueado");
    w.document.write(html);
    w.document.close();
    setTimeout(() => w.print(), 400);
  };

  const exportInspectorJson = (path: string) => {
    const route = PRERENDER_ROUTES.find((r) => r.path === path);
    if (!route) return;
    const o = overrides[path];
    const fullUrl = `${SITE}${path === "/" ? "" : path}`;
    const lh = lhRuns.find((r) => r.url === fullUrl);
    const payload = {
      generatedAt: new Date().toISOString(),
      route: {
        path,
        url: fullUrl,
        title: o?.title || route.title,
        description: o?.description || route.description,
        keywords: route.keywords ?? null,
        ogImage: o?.og_image || route.ogImage || null,
        ogType: route.ogType ?? "website",
      },
      override: o ?? null,
      schemas: route.schemas ?? [],
      lighthouse: lh ?? null,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `seo-${path.replace(/\//g, "_") || "root"}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("JSON-LD + metadados exportados");
  };

  const checkResources = async (path: string) => {
    setResourceCheck({ busy: true, results: [] });
    const route = PRERENDER_ROUTES.find((r) => r.path === path);
    const fullUrl = `${SITE}${path === "/" ? "" : path}`;
    const o = overrides[path];
    const ogImage = o?.og_image || route?.ogImage || `${SITE}/og-image.jpg`;

    // Coleta URLs de imagens dos schemas
    const schemaImages: string[] = [];
    for (const s of route?.schemas ?? []) {
      const flat = JSON.stringify(s);
      const matches = flat.match(/https?:\/\/[^"\s]+\.(?:jpg|jpeg|png|webp|avif|svg)/gi) ?? [];
      schemaImages.push(...matches);
    }

    const results: typeof resourceCheck.results = [];

    // Página (GET para extrair links/imagens/scripts reais)
    let html = "";
    try {
      const r = await fetch(fullUrl, { method: "GET", mode: "cors", cache: "no-store" });
      results.push({ url: fullUrl, type: "page", ok: r.ok, status: r.status });
      if (r.ok) html = await r.text();
    } catch {
      results.push({ url: fullUrl, type: "page", ok: null, error: "CORS/offline" });
    }

    // Parse HTML real para coletar <a>, <img>, <script>
    const pageImages: string[] = [];
    const pageScripts: string[] = [];
    const pageLinks: string[] = [];
    if (html) {
      try {
        const doc = new DOMParser().parseFromString(html, "text/html");
        doc.querySelectorAll("img[src]").forEach((el) => {
          const u = (el as HTMLImageElement).getAttribute("src");
          if (u && !u.startsWith("data:")) pageImages.push(new URL(u, fullUrl).href);
        });
        doc.querySelectorAll("script[src]").forEach((el) => {
          const u = (el as HTMLScriptElement).getAttribute("src");
          if (u) pageScripts.push(new URL(u, fullUrl).href);
        });
        doc.querySelectorAll("a[href]").forEach((el) => {
          const u = (el as HTMLAnchorElement).getAttribute("href");
          if (!u) return;
          if (u.startsWith("#") || u.startsWith("mailto:") || u.startsWith("tel:") || u.startsWith("whatsapp:") || u.startsWith("javascript:")) return;
          try {
            const abs = new URL(u, fullUrl).href;
            // só checa links internos (mesmo host) — externos podem bloquear CORS
            if (abs.startsWith(SITE) || abs.startsWith(window.location.origin)) {
              pageLinks.push(abs);
            }
          } catch { /* ignore */ }
        });
      } catch {
        results.push({ url: fullUrl, type: "page", ok: false, error: "parse HTML falhou" });
      }
    }

    // Imagens (Image preload, sem CORS) — schemas + img tags da página + og
    const imageUrls = Array.from(new Set([ogImage, ...schemaImages, ...pageImages]));
    await Promise.all(
      imageUrls.map(
        (u) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            const t = setTimeout(() => { results.push({ url: u, type: "image", ok: false, error: "timeout" }); resolve(); }, 8000);
            img.onload = () => { clearTimeout(t); results.push({ url: u, type: "image", ok: true }); resolve(); };
            img.onerror = () => { clearTimeout(t); results.push({ url: u, type: "image", ok: false, error: "load error" }); resolve(); };
            img.src = u;
          }),
      ),
    );

    // Scripts (HEAD)
    const scriptUrls = Array.from(new Set(pageScripts));
    await Promise.all(
      scriptUrls.map(async (u) => {
        try {
          const r = await fetch(u, { method: "HEAD", mode: "no-cors", cache: "no-store" });
          // no-cors devolve opaque (status=0); se chegou aqui sem throw, considera ok
          results.push({ url: u, type: "script", ok: r.type === "opaque" ? true : r.ok, status: r.status || undefined });
        } catch {
          results.push({ url: u, type: "script", ok: false, error: "load error" });
        }
      }),
    );

    // Links internos (HEAD) — limita a 30 para não sobrecarregar
    const uniqueLinks = Array.from(new Set(pageLinks)).slice(0, 30);
    await Promise.all(
      uniqueLinks.map(async (u) => {
        try {
          const r = await fetch(u, { method: "HEAD", cache: "no-store" });
          results.push({ url: u, type: "page", ok: r.ok, status: r.status });
        } catch {
          results.push({ url: u, type: "page", ok: null, error: "CORS/offline" });
        }
      }),
    );

    setResourceCheck({ busy: false, results });
    const broken = results.filter((r) => r.ok === false).length;
    const total = results.length;
    if (broken === 0) toast.success(`Recursos OK (${total} verificados)`);
    else toast.error(`${broken}/${total} recurso(s) com problema`);
  };

  return (
    <>
      <Helmet>
        <title>Painel SEO | Mestre dos Serviços</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto px-4 py-10 space-y-6">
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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="editor">Editor</TabsTrigger>
            <TabsTrigger value="validation">Validação</TabsTrigger>
            <TabsTrigger value="build-report">Relatório Build</TabsTrigger>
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
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={exportCsv}>
                    <Download className="h-4 w-4 mr-1" />Exportar CSV
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <label className="cursor-pointer">
                      <Upload className="h-4 w-4 mr-1" />Importar CSV
                      <input type="file" accept=".csv,text/csv" className="hidden"
                        onChange={(e) => { const f = e.target.files?.[0]; if (f) importCsv(f); e.currentTarget.value = ""; }} />
                    </label>
                  </Button>
                  <Button size="sm" variant="default" onClick={approveAllValid}>
                    <ShieldCheck className="h-4 w-4 mr-1" />Aprovar todos válidos
                  </Button>
                  <span className="text-xs text-muted-foreground self-center">
                    Aprovados: <b>{Object.values(overrides).filter((o) => o.approved_at).length}</b>/{PRERENDER_ROUTES.length}
                  </span>
                  <span className="text-xs text-muted-foreground self-center">
                    Edite em massa no Excel/Sheets. Linhas com path existente sobrescrevem; campos vazios mantêm o anterior do manifesto.
                  </span>
                </div>
                <Input placeholder="Filtrar por path ou título..." value={filter} onChange={(e) => setFilter(e.target.value)} />
                <div className="max-h-[500px] overflow-y-auto space-y-1 border rounded-md">
                  {filteredRoutes.map((r) => {
                    const has = !!overrides[r.path];
                    const approved = !!overrides[r.path]?.approved_at;
                    return (
                      <div key={r.path} className="flex items-center justify-between gap-2 px-3 py-2 border-b last:border-0 hover:bg-accent/50">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-mono truncate">{r.path}</div>
                          <div className="text-xs text-muted-foreground truncate">{overrides[r.path]?.title || r.title}</div>
                        </div>
                        {has && <Badge variant="secondary">custom</Badge>}
                        {approved ? (
                          <Badge className="bg-green-600 text-white hover:bg-green-700">aprovado</Badge>
                        ) : (
                          <Badge variant="outline">pendente</Badge>
                        )}
                        <Button size="sm" variant="outline" onClick={() => startEdit(r.path)}>Editar</Button>
                        {approved ? (
                          <Button size="sm" variant="ghost" onClick={() => unapproveRoute(r.path)} title="Remover aprovação">
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button size="sm" variant="ghost" onClick={() => approveRoute(r.path)} title="Aprovar metadados">
                            <ShieldCheck className="h-4 w-4 text-green-600" />
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" onClick={() => setInspectPath(r.path)} title="Inspecionar SEO">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => openHistory(r.path)} title="Histórico">
                          <History className="h-4 w-4" />
                        </Button>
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

          <TabsContent value="build-report" className="space-y-4 pt-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Relatório de validação do último build</CardTitle>
                  <p className="text-sm text-muted-foreground">Gerado automaticamente pelo plugin de prerender. Corrija erros antes de publicar.</p>
                </div>
                <Button variant="outline" size="sm" onClick={loadBuildReport}>Atualizar</Button>
              </CardHeader>
              <CardContent>
                {!buildReport && <p className="text-sm text-muted-foreground">Nenhum relatório encontrado. Faça um deploy/build para gerá-lo.</p>}
                {buildReport && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="border rounded p-2"><div className="text-xs text-muted-foreground">Rotas</div><div className="text-2xl font-bold">{buildReport.totalRoutes}</div></div>
                      <div className="border rounded p-2"><div className="text-xs text-muted-foreground">Schemas</div><div className="text-2xl font-bold">{buildReport.totalSchemas}</div></div>
                      <div className="border rounded p-2"><div className="text-xs text-muted-foreground">Erros</div><div className={`text-2xl font-bold ${buildReport.errors > 0 ? "text-destructive" : "text-green-600"}`}>{buildReport.errors}</div></div>
                      <div className="border rounded p-2"><div className="text-xs text-muted-foreground">Avisos</div><div className="text-2xl font-bold text-amber-600">{buildReport.warnings}</div></div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Gerado em {new Date(buildReport.createdAt).toLocaleString("pt-BR")} ({buildReport.source})
                    </div>
                    <div className="max-h-[480px] overflow-y-auto space-y-1">
                      {buildReport.issues.length === 0 && <div className="text-green-600 text-sm flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />Sem problemas detectados.</div>}
                      {buildReport.issues.map((i, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs border-b py-1">
                          <FileWarning className={`h-4 w-4 mt-0.5 shrink-0 ${i.level === "error" ? "text-destructive" : "text-amber-500"}`} />
                          <code className="font-mono">{i.path}</code>
                          <span className="text-muted-foreground">{i.type}</span>
                          <span>{i.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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

        <Dialog open={!!historyPath} onOpenChange={(o) => !o && setHistoryPath(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Histórico de versões — <code className="text-sm">{historyPath}</code></DialogTitle>
            </DialogHeader>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
              {versions.length === 0 && <p className="text-sm text-muted-foreground">Sem versões registradas.</p>}
              {versions.map((v) => (
                <div key={v.id} className="border rounded-md p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={v.action === "DELETE" || v.action === "delete" ? "destructive" : "secondary"}>{v.action}</Badge>
                      <span className="text-xs text-muted-foreground">{new Date(v.changed_at).toLocaleString("pt-BR")}</span>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => revertTo(v)}>
                      <RotateCcw className="h-4 w-4 mr-1" />Reverter
                    </Button>
                  </div>
                  <div className="text-xs"><strong>title:</strong> {v.title || <em>(vazio)</em>}</div>
                  <div className="text-xs"><strong>description:</strong> {v.description || <em>(vazio)</em>}</div>
                  {v.og_image && <div className="text-xs truncate"><strong>og_image:</strong> {v.og_image}</div>}
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!inspectPath} onOpenChange={(o) => !o && setInspectPath(null)}>
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Inspetor SEO — <code className="text-sm">{inspectPath}</code></DialogTitle>
            </DialogHeader>
            {inspectPath && (() => {
              const route = PRERENDER_ROUTES.find((r) => r.path === inspectPath);
              if (!route) return <p className="text-sm text-muted-foreground">Rota não encontrada no manifesto.</p>;
              const o = overrides[inspectPath];
              const title = o?.title || route.title;
              const description = o?.description || route.description;
              const ogImage = o?.og_image || route.ogImage || `${SITE}/og-image.jpg`;
              const fullUrl = `${SITE}${inspectPath === "/" ? "" : inspectPath}`;
              const REQUIRED: Record<string, string[]> = {
                Article: ["headline", "image", "datePublished", "author"],
                FAQPage: ["mainEntity"],
                BreadcrumbList: ["itemListElement"],
                LocalBusiness: ["name", "address", "telephone"],
                Service: ["name", "provider"],
              };
              const issues: ValidationIssue[] = [];
              if (!title || title.length < 10) issues.push({ path: inspectPath, type: "meta", level: "error", message: "title curto/ausente" });
              if (title && title.length > 70) issues.push({ path: inspectPath, type: "meta", level: "warn", message: `title ${title.length} chars` });
              if (!description || description.length < 50) issues.push({ path: inspectPath, type: "meta", level: "error", message: "description curta/ausente" });
              if (description && description.length > 165) issues.push({ path: inspectPath, type: "meta", level: "warn", message: `description ${description.length} chars` });
              for (const schema of route.schemas ?? []) {
                const ts = (schema as Record<string, unknown>)["@type"];
                const types = Array.isArray(ts) ? (ts as string[]) : ts ? [ts as string] : [];
                for (const t of types) {
                  for (const f of REQUIRED[t] ?? []) {
                    const v = (schema as Record<string, unknown>)[f];
                    if (v == null || (Array.isArray(v) && (v as unknown[]).length === 0))
                      issues.push({ path: inspectPath, type: t, level: "error", message: `falta "${f}"` });
                  }
                }
              }
              const errs = issues.filter((i) => i.level === "error").length;
              const lhForUrl = lhRuns.filter((r) => r.url === fullUrl).slice(0, 2);
              const latest = lhForUrl[0];
              const prev = lhForUrl[1];
              const delta = (k: keyof LhRow) => prev && latest && latest[k] != null && prev[k] != null ? Number(latest[k]) - Number(prev[k]) : null;
              const fmt = (v: number | null | undefined, suffix = "") => (v == null ? "—" : Math.round(Number(v)) + suffix);
              return (
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-2">
                    {errs === 0 ? (
                      <Badge className="bg-green-600"><CheckCircle2 className="h-3 w-3 mr-1" />Schemas válidos</Badge>
                    ) : (
                      <Badge variant="destructive">{errs} erro(s)</Badge>
                    )}
                    {issues.filter((i) => i.level === "warn").length > 0 && (
                      <Badge variant="outline">{issues.filter((i) => i.level === "warn").length} aviso(s)</Badge>
                    )}
                    {o && <Badge variant="secondary">override ativo</Badge>}
                  </div>

                  <div className="border rounded-md p-3 space-y-2">
                    <div className="text-xs font-semibold uppercase text-muted-foreground">Preview Google</div>
                    <div className="text-xs text-green-700">{fullUrl}</div>
                    <div className="text-base text-blue-700 font-medium leading-tight">{title}</div>
                    <div className="text-xs text-muted-foreground">{description}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><strong>Title:</strong> {title.length} chars</div>
                    <div><strong>Description:</strong> {description.length} chars</div>
                    <div className="col-span-2 truncate"><strong>OG image:</strong> <a href={ogImage} target="_blank" rel="noreferrer" className="underline">{ogImage}</a></div>
                  </div>

                  {issues.length > 0 && (
                    <div className="border rounded p-2 space-y-1">
                      <div className="text-xs font-semibold">Problemas</div>
                      {issues.map((i, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          <FileWarning className={`h-3 w-3 mt-0.5 ${i.level === "error" ? "text-destructive" : "text-amber-500"}`} />
                          <span className="text-muted-foreground">{i.type}</span>
                          <span>{i.message}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border rounded-md p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold uppercase text-muted-foreground flex items-center gap-1"><Gauge className="h-3 w-3" />Core Web Vitals</div>
                      <Button size="sm" onClick={() => runLighthouseFor(inspectPath)} disabled={inspectLhBusy}>
                        <Play className="h-3 w-3 mr-1" />{inspectLhBusy ? "Rodando..." : "Rodar Lighthouse agora"}
                      </Button>
                    </div>
                    {!latest && <p className="text-xs text-muted-foreground">Sem execuções para esta URL ainda.</p>}
                    {latest && (
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                        <Metric label="Performance" value={fmt(latest.performance_score)} delta={delta("performance_score")} positiveIsGood />
                        <Metric label="SEO" value={fmt(latest.seo_score)} delta={delta("seo_score")} positiveIsGood />
                        <Metric label="LCP" value={fmt(latest.lcp_ms, "ms")} delta={delta("lcp_ms")} positiveIsGood={false} />
                        <Metric label="INP" value={fmt(latest.inp_ms, "ms")} delta={delta("inp_ms")} positiveIsGood={false} />
                        <Metric label="CLS" value={latest.cls != null ? Number(latest.cls).toFixed(3) : "—"} delta={delta("cls")} positiveIsGood={false} />
                      </div>
                    )}
                    {prev && latest && (
                      <div className="text-[10px] text-muted-foreground">
                        Comparado com {new Date(prev.created_at).toLocaleString("pt-BR")}
                      </div>
                    )}
                    {latest && (
                      <div className="space-y-1 mt-2">
                        <div className="text-xs font-semibold uppercase text-muted-foreground">Sugestões automáticas</div>
                        {lhSuggestions(latest).map((s, i) => (
                          <div
                            key={i}
                            className={`text-xs flex items-start gap-2 border rounded p-2 ${
                              s.level === "ok" ? "border-green-200 bg-green-50/50" :
                              s.level === "warn" ? "border-amber-200 bg-amber-50/50" :
                              "border-destructive/40 bg-destructive/5"
                            }`}
                          >
                            <Badge variant={s.level === "bad" ? "destructive" : s.level === "warn" ? "outline" : "secondary"} className="shrink-0">{s.metric}</Badge>
                            <span>{s.tip}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border rounded-md p-3 space-y-2">
                    <div className="text-xs font-semibold uppercase text-muted-foreground">JSON-LD ({route.schemas?.length ?? 0})</div>
                    {(route.schemas ?? []).map((s, i) => (
                      <details key={i} className="border rounded p-2 text-xs">
                        <summary className="cursor-pointer font-mono">
                          {Array.isArray(s["@type"]) ? (s["@type"] as string[]).join(", ") : String(s["@type"] ?? "schema")}
                        </summary>
                        <pre className="mt-2 overflow-x-auto text-[10px] bg-muted p-2 rounded">{JSON.stringify(s, null, 2)}</pre>
                      </details>
                    ))}
                  </div>

                  <div className="border rounded-md p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-semibold uppercase text-muted-foreground">Links e recursos</div>
                      <Button size="sm" variant="outline" onClick={() => checkResources(inspectPath)} disabled={resourceCheck.busy}>
                        <Play className="h-3 w-3 mr-1" />{resourceCheck.busy ? "Verificando..." : "Verificar agora"}
                      </Button>
                    </div>
                    {resourceCheck.results.length === 0 && (
                      <p className="text-xs text-muted-foreground">Verifica a página e as imagens (OG + schema) e mostra falhas/quebras.</p>
                    )}
                    {resourceCheck.results.map((r, i) => (
                      <div key={i} className="text-xs flex items-center gap-2 border-b py-1">
                        {r.ok === true ? <CheckCircle2 className="h-3 w-3 text-green-600 shrink-0" /> :
                          r.ok === false ? <FileWarning className="h-3 w-3 text-destructive shrink-0" /> :
                          <AlertCircle className="h-3 w-3 text-amber-500 shrink-0" />}
                        <span className="text-muted-foreground">{r.type}</span>
                        <code className="truncate flex-1">{r.url}</code>
                        {r.status && <span className="text-muted-foreground">{r.status}</span>}
                        {r.error && <span className="text-destructive">{r.error}</span>}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => exportInspectorCsv(inspectPath)}>
                      <Download className="h-3 w-3 mr-1" />Exportar CSV
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => exportInspectorPdf(inspectPath)}>
                      <Download className="h-3 w-3 mr-1" />Exportar PDF
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => exportInspectorJson(inspectPath)}>
                      <Download className="h-3 w-3 mr-1" />Exportar JSON
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a href={`https://search.google.com/test/rich-results?url=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noreferrer">
                        Rich Results Test <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noreferrer">
                        PageSpeed Insights <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a href={fullUrl} target="_blank" rel="noreferrer">Abrir página <ExternalLink className="h-3 w-3 ml-1" /></a>
                    </Button>
                  </div>
                </div>
              );
            })()}
          </DialogContent>
        </Dialog>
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
  approved_at?: string | null;
  approved_by?: string | null;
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

interface VersionRow {
  id: string;
  path: string;
  title: string | null;
  description: string | null;
  keywords: string | null;
  og_image: string | null;
  action: string;
  changed_at: string;
}

interface BuildReport {
  createdAt: string;
  totalRoutes: number;
  totalSchemas: number;
  errors: number;
  warnings: number;
  issues: ValidationIssue[];
  source: string;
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