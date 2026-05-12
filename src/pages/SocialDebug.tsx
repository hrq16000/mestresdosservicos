import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { detectRouteContext } from "@/lib/routeContext";
import { PRERENDER_ROUTES, SITE } from "@/seo/routesManifest";

const TAGS = [
  "og:title",
  "og:description",
  "og:image",
  "og:image:url",
  "og:image:secure_url",
  "og:url",
  "twitter:card",
  "twitter:image",
] as const;

const FAVICONS = ["/favicon.ico", "/favicon-32.png", "/favicon-16.png", "/apple-touch-icon.png", "/logo.jpg", "/og-image.jpg"];

const ORIGINS = {
  apex: "https://mestredosservicos.com.br",
  www: "https://www.mestredosservicos.com.br",
} as const;
type OriginKey = keyof typeof ORIGINS;

interface RouteRow {
  path: string;
  status: "ok" | "warn" | "error" | "loading";
  meta: Record<string, string>;
  context: ReturnType<typeof detectRouteContext>;
  message?: string;
  /** Meta paralela buscada de apex e www, para comparação lado a lado. */
  origins?: Partial<Record<OriginKey, { meta: Record<string, string>; error?: string }>>;
}

function parseMeta(html: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /<meta\s+[^>]*?(?:property|name)=["']([^"']+)["'][^>]*?content=["']([^"']*)["'][^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out[m[1].toLowerCase()] = m[2];
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  if (titleMatch) out["title"] = titleMatch[1];
  return out;
}

async function loadOrigin(origin: string, path: string) {
  try {
    const res = await fetch(`${origin}${path}`, { headers: { Accept: "text/html" }, mode: "cors" });
    const text = await res.text();
    return { meta: parseMeta(text) };
  } catch (e) {
    return { meta: {}, error: String(e) };
  }
}

async function loadRoute(path: string, includeOrigins: boolean): Promise<RouteRow> {
  const context = detectRouteContext(path);
  try {
    const res = await fetch(path === "/" ? "/" : path, { headers: { Accept: "text/html" } });
    const text = await res.text();
    const meta = parseMeta(text);
    const expectedOg = `${SITE}/og-image.jpg`;
    const ok = meta["og:image"] === expectedOg && meta["twitter:image"] === expectedOg;
    let origins: RouteRow["origins"] | undefined;
    if (includeOrigins) {
      const [apex, www] = await Promise.all([
        loadOrigin(ORIGINS.apex, path),
        loadOrigin(ORIGINS.www, path),
      ]);
      origins = { apex, www };
    }
    return {
      path,
      status: ok ? "ok" : "warn",
      meta,
      context,
      message: ok ? undefined : `og:image=${meta["og:image"] || "—"} | twitter:image=${meta["twitter:image"] || "—"}`,
      origins,
    };
  } catch (e) {
    return { path, status: "error", meta: {}, context, message: String(e) };
  }
}

export default function SocialDebug() {
  const allRoutes = useMemo(() => PRERENDER_ROUTES.map((r) => r.path), []);
  const [filter, setFilter] = useState("");
  const [rows, setRows] = useState<RouteRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [limit, setLimit] = useState(20);
  const [compareOrigins, setCompareOrigins] = useState(false);
  // Filtros estruturados por contexto detectado (serviço/cidade/bairro/equipamento).
  const [fService, setFService] = useState("");
  const [fCity, setFCity] = useState("");
  const [fNeighborhood, setFNeighborhood] = useState("");
  const [fEquipment, setFEquipment] = useState("");

  // Indexa contexto por rota uma única vez.
  const contextByRoute = useMemo(() => {
    const map = new Map<string, ReturnType<typeof detectRouteContext>>();
    for (const p of allRoutes) map.set(p, detectRouteContext(p));
    return map;
  }, [allRoutes]);

  const facets = useMemo(() => {
    const services = new Set<string>();
    const cities = new Set<string>();
    const neighborhoods = new Set<string>();
    const equipments = new Set<string>();
    for (const ctx of contextByRoute.values()) {
      if (ctx.service) services.add(ctx.service);
      if (ctx.city) cities.add(ctx.city);
      if (ctx.neighborhood) neighborhoods.add(ctx.neighborhood);
      if (ctx.subService) equipments.add(ctx.subService);
    }
    const sort = (s: Set<string>) => [...s].sort((a, b) => a.localeCompare(b, "pt-BR"));
    return { services: sort(services), cities: sort(cities), neighborhoods: sort(neighborhoods), equipments: sort(equipments) };
  }, [contextByRoute]);

  const filtered = useMemo(() => {
    return allRoutes
      .filter((r) => r.toLowerCase().includes(filter.toLowerCase()))
      .filter((r) => {
        const ctx = contextByRoute.get(r) || {};
        if (fService && ctx.service !== fService) return false;
        if (fCity && ctx.city !== fCity) return false;
        if (fNeighborhood && ctx.neighborhood !== fNeighborhood) return false;
        if (fEquipment && ctx.subService !== fEquipment) return false;
        return true;
      })
      .slice(0, limit);
  }, [allRoutes, filter, limit, fService, fCity, fNeighborhood, fEquipment, contextByRoute]);

  async function run() {
    setLoading(true);
    setRows(filtered.map((p) => ({ path: p, status: "loading", meta: {}, context: detectRouteContext(p) })));
    const results: RouteRow[] = [];
    for (const p of filtered) {
      // eslint-disable-next-line no-await-in-loop
      results.push(await loadRoute(p, compareOrigins));
      setRows([...results, ...filtered.slice(results.length).map((pp) => ({
        path: pp, status: "loading" as const, meta: {}, context: detectRouteContext(pp),
      }))]);
    }
    setLoading(false);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "social-debug-report.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  useEffect(() => {
    document.title = "Social Debug — Mestre dos Serviços";
  }, []);

  const summary = useMemo(() => {
    const ok = rows.filter((r) => r.status === "ok").length;
    const warn = rows.filter((r) => r.status === "warn").length;
    const err = rows.filter((r) => r.status === "error").length;
    return { ok, warn, err, total: rows.length };
  }, [rows]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">Social Debug</h1>
          <p className="text-muted-foreground text-sm">
            Inspeciona <code>og:image</code>, <code>twitter:image</code>, favicon e contexto (serviço/bairro/equipamento)
            por rota. Útil para auditar previews de WhatsApp/Facebook/Twitter.
          </p>
        </header>

        <Card className="p-4 space-y-3">
          <div className="flex flex-wrap gap-2 items-center">
            <Input
              placeholder="Filtrar rotas (ex.: /informatica, /local/)"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="max-w-md"
            />
            <Input
              type="number"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value) || 20)}
              className="w-24"
            />
            <Button onClick={run} disabled={loading}>
              {loading ? "Auditando…" : `Auditar ${filtered.length} rota(s)`}
            </Button>
            <Button variant="outline" onClick={exportJson} disabled={!rows.length}>
              Exportar JSON
            </Button>
            <label className="flex items-center gap-1.5 text-xs ml-2">
              <input
                type="checkbox"
                checked={compareOrigins}
                onChange={(e) => setCompareOrigins(e.target.checked)}
              />
              Comparar apex × www
            </label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <select className="text-xs border rounded px-2 py-1.5 bg-background" value={fService} onChange={(e) => setFService(e.target.value)}>
              <option value="">Serviço (todos)</option>
              {facets.services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="text-xs border rounded px-2 py-1.5 bg-background" value={fCity} onChange={(e) => setFCity(e.target.value)}>
              <option value="">Cidade (todas)</option>
              {facets.cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="text-xs border rounded px-2 py-1.5 bg-background" value={fNeighborhood} onChange={(e) => setFNeighborhood(e.target.value)}>
              <option value="">Bairro (todos)</option>
              {facets.neighborhoods.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select className="text-xs border rounded px-2 py-1.5 bg-background" value={fEquipment} onChange={(e) => setFEquipment(e.target.value)}>
              <option value="">Equipamento (todos)</option>
              {facets.equipments.map((eq) => <option key={eq} value={eq}>{eq}</option>)}
            </select>
            {(fService || fCity || fNeighborhood || fEquipment) && (
              <button
                type="button"
                onClick={() => { setFService(""); setFCity(""); setFNeighborhood(""); setFEquipment(""); }}
                className="text-xs text-muted-foreground underline col-span-2 md:col-span-4 text-left"
              >
                Limpar filtros de contexto
              </button>
            )}
          </div>
          {rows.length > 0 && (
            <div className="text-sm text-muted-foreground">
              {summary.ok} OK · {summary.warn} divergentes · {summary.err} erro · {summary.total} total
            </div>
          )}
        </Card>

        <Card className="p-4 space-y-2">
          <h2 className="font-semibold">Assets globais</h2>
          <div className="flex flex-wrap gap-3">
            {FAVICONS.map((f) => (
              <div key={f} className="flex items-center gap-2 text-xs border rounded p-2">
                <img src={f} alt={f} className="w-8 h-8 object-contain" loading="lazy" />
                <code>{f}</code>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-3">
          {rows.map((r) => (
            <Card key={r.path} className="p-4 space-y-2">
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <a href={r.path} target="_blank" rel="noreferrer" className="font-mono text-sm hover:underline">
                  {r.path}
                </a>
                <span
                  className={
                    r.status === "ok"
                      ? "text-xs px-2 py-1 rounded bg-green-500/15 text-green-700 dark:text-green-400"
                      : r.status === "warn"
                        ? "text-xs px-2 py-1 rounded bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"
                        : r.status === "error"
                          ? "text-xs px-2 py-1 rounded bg-red-500/15 text-red-700 dark:text-red-400"
                          : "text-xs px-2 py-1 rounded bg-muted"
                  }
                >
                  {r.status}
                </span>
              </div>
              {(r.context.service || r.context.city || r.context.neighborhood || r.context.subService) && (
                <div className="text-xs text-muted-foreground">
                  Contexto: {[
                    r.context.service && `serviço=${r.context.service}`,
                    r.context.subService && `equipamento=${r.context.subService}`,
                    r.context.city && `cidade=${r.context.city}`,
                    r.context.neighborhood && `bairro=${r.context.neighborhood}`,
                  ].filter(Boolean).join(" · ")}
                </div>
              )}
              {r.status !== "loading" && (
                <div className="grid md:grid-cols-2 gap-2 text-xs">
                  {TAGS.map((t) => (
                    <div key={t} className="flex gap-2">
                      <code className="text-muted-foreground min-w-[160px]">{t}</code>
                      <span className="break-all">{r.meta[t] || "—"}</span>
                    </div>
                  ))}
                </div>
              )}
              {r.meta["og:image"] && (
                <img
                  src={r.meta["og:image"]}
                  alt={`Preview ${r.path}`}
                  className="mt-2 max-w-md w-full rounded border"
                  loading="lazy"
                />
              )}
              {r.origins && (
                <div className="mt-3 grid md:grid-cols-2 gap-3 text-[11px]">
                  {(["apex", "www"] as OriginKey[]).map((o) => {
                    const data = r.origins?.[o];
                    return (
                      <div key={o} className="border rounded p-2 bg-muted/30">
                        <div className="font-mono mb-1 flex items-center gap-1.5">
                          <strong>{o}</strong>
                          <span className="text-muted-foreground">{ORIGINS[o]}</span>
                        </div>
                        {data?.error ? (
                          <p className="text-red-600 break-all">{data.error} (CORS pode bloquear no preview)</p>
                        ) : (
                          <div className="grid gap-1">
                            {TAGS.map((t) => (
                              <div key={t} className="flex gap-2">
                                <code className="text-muted-foreground min-w-[140px]">{t}</code>
                                <span className="break-all">{data?.meta[t] || "—"}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {(() => {
                    const a = r.origins?.apex?.meta || {};
                    const w = r.origins?.www?.meta || {};
                    const diffs = TAGS.filter((t) => (a[t] || "") !== (w[t] || ""));
                    if (diffs.length === 0) return (
                      <p className="md:col-span-2 text-emerald-700 dark:text-emerald-400">apex e www idênticos.</p>
                    );
                    return (
                      <p className="md:col-span-2 text-yellow-700 dark:text-yellow-400">
                        Divergências: {diffs.join(", ")}
                      </p>
                    );
                  })()}
                </div>
              )}
              {r.message && <p className="text-xs text-muted-foreground">{r.message}</p>}
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}