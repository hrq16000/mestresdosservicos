import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE = "https://www.mestredosservicos.com.br";
const SITEMAPS = [
  "sitemap-neighborhoods.xml",
  "sitemap-servicos-cidade.xml",
  "sitemap-locations.xml",
  "sitemap-services.xml",
];

function parseLocs(xml: string): string[] {
  const out: string[] = [];
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) out.push(m[1].trim());
  return out;
}

async function pingIndexNow(urls: string[]) {
  if (!urls.length) return { ok: true, count: 0, skipped: true };
  const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
  const ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
  // Reuse our existing indexnow-ping function. Send paths (not absolute URLs).
  const paths = urls.map((u) => u.replace(/^https?:\/\/[^/]+/, ""));
  // batch in groups of 50
  let pinged = 0;
  const responses: unknown[] = [];
  for (let i = 0; i < paths.length; i += 50) {
    const batch = paths.slice(i, i + 50);
    const r = await fetch(`${SUPABASE_URL}/functions/v1/indexnow-ping`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON, Authorization: `Bearer ${ANON}` },
      body: JSON.stringify({ paths: batch }),
    });
    const body = await r.json().catch(() => ({}));
    responses.push({ status: r.status, body });
    if (r.ok) pinged += batch.length;
  }
  return { ok: true, count: pinged, responses };
}

async function pingGoogleSitemap(): Promise<number | null> {
  // Google deprecated the unauthenticated /ping endpoint in 2023.
  // We still attempt it for legacy crawlers and log status; main submission
  // should be done via Google Search Console API once a service account is configured.
  try {
    const r = await fetch(
      `https://www.google.com/ping?sitemap=${encodeURIComponent(SITE + "/sitemap-index.xml")}`,
      { method: "GET" },
    );
    return r.status;
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  try {
    const body = (await req.json().catch(() => ({}))) as {
      sitemaps?: string[];
      dryRun?: boolean;
    };
    const targets = body.sitemaps?.length ? body.sitemaps : SITEMAPS;

    const allCurrent: { name: string; url: string }[] = [];
    for (const name of targets) {
      try {
        const r = await fetch(`${SITE}/${name}`, { headers: { "cache-control": "no-cache" } });
        if (!r.ok) {
          console.log(`fetch ${name} -> ${r.status}`);
          continue;
        }
        const xml = await r.text();
        for (const u of parseLocs(xml)) allCurrent.push({ name, url: u });
      } catch (e) {
        console.log(`fetch ${name} error`, e);
      }
    }

    // Read existing snapshots
    const { data: known } = await supabase
      .from("sitemap_url_snapshots")
      .select("sitemap_name,url")
      .in("sitemap_name", targets);
    const knownSet = new Set((known ?? []).map((k: any) => `${k.sitemap_name}::${k.url}`));

    const newOnes = allCurrent.filter((c) => !knownSet.has(`${c.name}::${c.url}`));

    let pingedCount = 0;
    let googleStatus: number | null = null;
    let indexNowResp: any = null;

    if (!body.dryRun && newOnes.length) {
      indexNowResp = await pingIndexNow(newOnes.map((n) => n.url));
      pingedCount = indexNowResp.count ?? 0;

      // Insert new URLs into snapshot
      const rows = newOnes.map((n) => ({
        sitemap_name: n.name,
        url: n.url,
        last_pinged_at: new Date().toISOString(),
        ping_status: indexNowResp?.ok ? "ok" : "partial",
      }));
      // chunk inserts
      for (let i = 0; i < rows.length; i += 500) {
        await supabase
          .from("sitemap_url_snapshots")
          .upsert(rows.slice(i, i + 500), { onConflict: "sitemap_name,url" });
      }
    }

    if (!body.dryRun) {
      googleStatus = await pingGoogleSitemap();
    }

    const summary = {
      ok: true,
      ranAt: new Date().toISOString(),
      totalUrls: allCurrent.length,
      newUrls: newOnes.length,
      pingedIndexNow: pingedCount,
      googleSitemapStatus: googleStatus,
      sample: newOnes.slice(0, 20).map((n) => n.url),
      dryRun: !!body.dryRun,
    };

    if (!body.dryRun) {
      await supabase.from("sitemap_refresh_runs").insert({
        total_urls: summary.totalUrls,
        new_urls: summary.newUrls,
        pinged_indexnow: summary.pingedIndexNow,
        google_sitemap_status: summary.googleSitemapStatus,
        details: { sample: summary.sample, indexNow: indexNowResp, targets },
      });
    }

    return new Response(JSON.stringify(summary), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("sitemap-refresh error", e);
    return new Response(JSON.stringify({ ok: false, error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});