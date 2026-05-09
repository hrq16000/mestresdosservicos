import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface RunBody {
  urls?: string[];
  strategy?: "mobile" | "desktop";
}

const PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

async function runOne(url: string, strategy: string) {
  const u = new URL(PSI);
  u.searchParams.set("url", url);
  u.searchParams.set("strategy", strategy);
  ["performance", "seo", "accessibility", "best-practices"].forEach((c) =>
    u.searchParams.append("category", c),
  );
  const apiKey = Deno.env.get("PAGESPEED_API_KEY");
  if (apiKey) u.searchParams.set("key", apiKey);
  const r = await fetch(u.toString());
  if (!r.ok) throw new Error(`PSI ${r.status}: ${await r.text()}`);
  const j = await r.json();
  const cats = j.lighthouseResult?.categories ?? {};
  const audits = j.lighthouseResult?.audits ?? {};
  const num = (a: string) => audits[a]?.numericValue ?? null;
  return {
    url,
    strategy,
    performance_score: cats.performance?.score != null ? cats.performance.score * 100 : null,
    seo_score: cats.seo?.score != null ? cats.seo.score * 100 : null,
    accessibility_score: cats.accessibility?.score != null ? cats.accessibility.score * 100 : null,
    best_practices_score: cats["best-practices"]?.score != null ? cats["best-practices"].score * 100 : null,
    lcp_ms: num("largest-contentful-paint"),
    inp_ms: num("interaction-to-next-paint") ?? num("max-potential-fid"),
    cls: num("cumulative-layout-shift"),
    fcp_ms: num("first-contentful-paint"),
    ttfb_ms: num("server-response-time"),
    raw: { fetchTime: j.lighthouseResult?.fetchTime, finalUrl: j.lighthouseResult?.finalUrl },
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const body = (await req.json().catch(() => ({}))) as RunBody;
    const urls = body.urls?.length
      ? body.urls
      : [
          "https://mestredosservicos.com.br/",
          "https://mestredosservicos.com.br/assistencia-tecnica",
          "https://mestredosservicos.com.br/eletrica",
          "https://mestredosservicos.com.br/informatica",
        ];
    const strategy = body.strategy ?? "mobile";
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const results: unknown[] = [];
    for (const u of urls.slice(0, 12)) {
      try {
        const r = await runOne(u, strategy);
        await supabase.from("lighthouse_runs").insert(r);
        results.push({ url: u, ok: true, performance: r.performance_score });
      } catch (e) {
        results.push({ url: u, ok: false, error: String(e) });
      }
    }
    return new Response(JSON.stringify({ ok: true, results }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});