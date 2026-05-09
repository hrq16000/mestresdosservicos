import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE = "https://mestredosservicos.com.br";
const HOST = "mestredosservicos.com.br";

// Mantido em sincronia com src/data/bairroServicos.ts (72 combinações)
const SERVICOS = ["eletricista", "encanador", "pintor", "marido", "informatica", "cftv"] as const;
const BAIRROS = [
  ["centro", "curitiba"], ["batel", "curitiba"], ["agua-verde", "curitiba"],
  ["boqueirao", "curitiba"], ["portao", "curitiba"], ["santa-felicidade", "curitiba"],
  ["cajuru", "curitiba"], ["boa-vista", "curitiba"],
  ["centro-sjp", "sao-jose-dos-pinhais"], ["afonso-pena", "sao-jose-dos-pinhais"],
  ["centro-pinhais", "pinhais"],
  ["centro-colombo", "colombo"],
] as const;

const ALL_PATHS: string[] = [];
for (const s of SERVICOS) for (const [b, c] of BAIRROS) ALL_PATHS.push(`/local/${s}-${b}-${c}`);

const PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

async function runOne(url: string, strategy: "mobile" | "desktop") {
  const u = new URL(PSI);
  u.searchParams.set("url", url);
  u.searchParams.set("strategy", strategy);
  ["performance", "seo", "accessibility", "best-practices"].forEach((c) =>
    u.searchParams.append("category", c),
  );
  const apiKey = Deno.env.get("PAGESPEED_API_KEY");
  if (apiKey) u.searchParams.set("key", apiKey);
  const r = await fetch(u.toString());
  if (!r.ok) throw new Error(`PSI ${r.status}`);
  const j = await r.json();
  const cats = j.lighthouseResult?.categories ?? {};
  const audits = j.lighthouseResult?.audits ?? {};
  const num = (a: string) => audits[a]?.numericValue ?? null;
  return {
    url, strategy,
    performance_score: cats.performance?.score != null ? cats.performance.score * 100 : null,
    seo_score: cats.seo?.score != null ? cats.seo.score * 100 : null,
    accessibility_score: cats.accessibility?.score != null ? cats.accessibility.score * 100 : null,
    best_practices_score: cats["best-practices"]?.score != null ? cats["best-practices"].score * 100 : null,
    lcp_ms: num("largest-contentful-paint"),
    inp_ms: num("interaction-to-next-paint") ?? num("max-potential-fid"),
    cls: num("cumulative-layout-shift"),
    fcp_ms: num("first-contentful-paint"),
    ttfb_ms: num("server-response-time"),
    raw: { fetchTime: j.lighthouseResult?.fetchTime, source: "cron-local" },
  };
}

async function pingIndexNow(paths: string[]) {
  const key = Deno.env.get("INDEXNOW_KEY");
  if (!key) return { ok: false, skipped: true };
  const urlList = paths.map((p) => `${SITE}${p}`);
  const body = { host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList };
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return { ok: r.ok, status: r.status, count: urlList.length };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const body = (await req.json().catch(() => ({}))) as { batchSize?: number; dayOffset?: number; pingAll?: boolean };
    const batchSize = Math.min(Math.max(body.batchSize ?? 12, 1), 24);
    // Rotaciona o lote pelo dia do ano (ou usa offset manual)
    const day = body.dayOffset ?? Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    const totalBatches = Math.ceil(ALL_PATHS.length / batchSize);
    const batchIdx = day % totalBatches;
    const start = batchIdx * batchSize;
    const batch = ALL_PATHS.slice(start, start + batchSize);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const lhResults: Array<{ url: string; ok: boolean; performance?: number | null; error?: string }> = [];
    for (const path of batch) {
      const url = `${SITE}${path}`;
      try {
        const r = await runOne(url, "mobile");
        await supabase.from("lighthouse_runs").insert(r);
        lhResults.push({ url, ok: true, performance: r.performance_score });
      } catch (e) {
        lhResults.push({ url, ok: false, error: String(e) });
      }
    }

    const indexNow = body.pingAll === false
      ? await pingIndexNow(batch)
      : await pingIndexNow(ALL_PATHS);

    return new Response(
      JSON.stringify({
        ok: true,
        batchIdx, totalBatches, batchSize,
        lighthouse: lhResults,
        indexNow,
        ranAt: new Date().toISOString(),
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});