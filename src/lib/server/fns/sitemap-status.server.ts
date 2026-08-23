import { externalFetch } from "../externalFetch.server";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const INDEXNOW_KEY_FILE = "/3230f397867a870af9beb5f596be2737.txt";

const SITEMAPS = [
  "/sitemap-index.xml",
  "/sitemap.xml",
  "/sitemap-auto.xml",
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-neighborhoods.xml",
  "/sitemap-blog.xml",
  "/sitemap-facilities.xml",
  "/sitemap-premium.xml",
  "/robots.txt",
];

/** Páginas de maior tráfego orgânico — monitoradas contra 404/redirect/canônico. */
const KEY_PAGES = [
  "/",
  "/assistencia-tecnica-sao-jose-dos-pinhais",
  "/conserto-tv-sao-jose-dos-pinhais",
  "/conserto-tv-pinhais",
  "/hidraulica",
  "/cftv",
  "/eletrica",
  "/informatica",
  "/precos",
  "/facilities",
];

/** Quantas URLs do sitemap são sorteadas e testadas a cada execução. */
const SAMPLE_SIZE = 12;

type Check = { target: string; ok: boolean; status: number; detail: string; critical: boolean };

const canonicalOf = (html: string) =>
  html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ?? "";

/** Verifica 404, redirect inesperado e canônico autorreferente de uma página. */
async function probePage(site: string, path: string, critical: boolean): Promise<Check> {
  const url = `${site}${path}`;
  try {
    const head = await fetch(url, {
      redirect: "manual",
      headers: { "User-Agent": "MDS-SeoMonitor/1.0" },
    });
    if (head.status >= 300 && head.status < 400) {
      return {
        target: path,
        ok: false,
        status: head.status,
        detail: `redirect para ${head.headers.get("location") ?? "?"}`,
        critical,
      };
    }
    const html = await head.text();
    if (head.status !== 200) {
      return { target: path, ok: false, status: head.status, detail: `HTTP ${head.status}`, critical };
    }
    if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html)) {
      return { target: path, ok: false, status: 200, detail: "marcada como noindex", critical };
    }
    const canonical = canonicalOf(html);
    const expected = `${site}${path === "/" ? "" : path}`;
    const canonicalOk =
      canonical.replace(/\/$/, "") === expected.replace(/\/$/, "") || canonical === "";
    // Rotas não pré-renderizadas caem no shell SPA (canonical da home no HTML
    // bruto) e recebem o canonical correto via CanonicalManager no cliente.
    const isSpaShell = !canonicalOk && canonical.replace(/\/$/, "") === site.replace(/\/$/, "");
    if (isSpaShell) {
      return {
        target: path,
        ok: true,
        status: 200,
        detail: "200 · shell SPA (canonical aplicado no cliente)",
        critical: false,
      };
    }
    return {
      target: path,
      ok: canonicalOk,
      status: 200,
      detail: canonicalOk
        ? `200 · canônico ${canonical || "(herdado)"}`
        : `canônico divergente: ${canonical}`,
      critical,
    };
  } catch (e) {
    return {
      target: path,
      ok: false,
      status: 0,
      detail: e instanceof Error ? e.message : String(e),
      critical,
    };
  }
}

/** Sorteia URLs do sitemap-index e valida cada uma (detecta 404 em massa). */
async function sampleSitemapUrls(site: string): Promise<{ checks: Check[]; total: number }> {
  try {
    const index = await (await fetch(`${site}/sitemap-index.xml`)).text();
    const files = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const all: string[] = [];
    for (const file of files) {
      const xml = await (await fetch(file)).text();
      all.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    }
    const sample = all.sort(() => Math.random() - 0.5).slice(0, SAMPLE_SIZE);
    const checks = await Promise.all(
      sample.map((u) => probePage(site, new URL(u).pathname, false)),
    );
    return { checks, total: all.length };
  } catch (e) {
    return {
      checks: [
        {
          target: "/sitemap-index.xml (amostragem)",
          ok: false,
          status: 0,
          detail: e instanceof Error ? e.message : String(e),
          critical: true,
        },
      ],
      total: 0,
    };
  }
}

async function probe(site: string, path: string, critical: boolean, expect?: RegExp): Promise<Check> {
  const url = `${site}${path}`;
  try {
    const res = await fetch(url, { headers: { "User-Agent": "MDS-HealthCheck/1.0" } });
    const body = await res.text();
    let ok = res.status === 200 && body.trim().length > 0;
    let detail = `${res.status} · ${body.length} bytes`;
    if (ok && expect && !expect.test(body)) {
      ok = false;
      detail += " · conteúdo inesperado";
    }
    return { target: path, ok, status: res.status, detail, critical };
  } catch (e) {
    return {
      target: path,
      ok: false,
      status: 0,
      detail: e instanceof Error ? e.message : String(e),
      critical,
    };
  }
}

async function notifySlack(text: string) {
  const hook = process.env['SLACK_ALERT_WEBHOOK_URL'];
  if (!hook) return "slack: não configurado";
  const res = await externalFetch("slack", hook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return `slack: ${res.status}`;
}

async function notifyPagerDuty(site: string, summary: string, severity: string, details: unknown) {
  const key = process.env['PAGERDUTY_ROUTING_KEY'];
  if (!key) return "pagerduty: não configurado";
  const res = await externalFetch("pagerduty", "https://events.pagerduty.com/v2/enqueue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      routing_key: key,
      event_action: "trigger",
      dedup_key: "mds-sitemap-status",
      payload: {
        summary,
        severity,
        source: site,
        component: "sitemap-status",
        custom_details: details,
      },
    }),
  });
  return `pagerduty: ${res.status}`;
}

async function notifyEmailWhatsApp(status: string, message: string) {
  try {
    const url = `${process.env['SUPABASE_URL']}/functions/v1/notify-admin`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env['SUPABASE_SERVICE_ROLE_KEY'] ?? ""}`,
      },
      body: JSON.stringify({
        type: "frontend_error",
        alertEmail: true,
        alertWhatsApp: true,
        record: {
          type: `sitemap-status:${status}`,
          route: "/admin/sitemap-status",
          message,
          release: process.env['RELEASE'] ?? "prod",
        },
      }),
    });
    return `notify-admin: ${res.status}`;
  } catch (e) {
    return `notify-admin: ${e instanceof Error ? e.message : String(e)}`;
  }
}

/** Grava a execução no histórico (tabela seo_health_runs). */
async function persistRun(row: Record<string, unknown>) {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_SERVICE_ROLE_KEY'];
  if (!url || !key) return "history: credenciais ausentes";
  try {
    const res = await fetch(`${url}/rest/v1/seo_health_runs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    return `history: ${res.status}`;
  } catch (e) {
    return `history: ${e instanceof Error ? e.message : String(e)}`;
  }
}

const handler = async (req: Request): Promise<Response> => {
  const SITE = process.env['SITE_URL'] ?? "https://www.mestredosservicos.com.br";

  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const silent = Boolean((body as { silent?: boolean }).silent);

    const infra: Check[] = await Promise.all([
      // IndexNow é gate obrigatório: sem chave 200 o status nunca é healthy.
      probe(SITE, INDEXNOW_KEY_FILE, true, /^[a-f0-9]{8,}$/i),
      ...SITEMAPS.map((p) => probe(SITE, p, p === "/sitemap-index.xml" || p === "/sitemap.xml" || p === "/robots.txt")),
    ]);
    const pages = await Promise.all(KEY_PAGES.map((p) => probePage(SITE, p, true)));
    const { checks: sampled, total: sitemapUrls } = await sampleSitemapUrls(SITE);
    const checks: Check[] = [...infra, ...pages, ...sampled];

    const indexnow = infra[0];
    const failedCritical = checks.filter((c) => !c.ok && c.critical);
    const failedMinor = checks.filter((c) => !c.ok && !c.critical);

    const status: "healthy" | "degraded" | "unhealthy" =
      failedCritical.length > 0 ? "unhealthy" : failedMinor.length > 0 ? "degraded" : "healthy";

    const alerts: string[] = [];
    if (status !== "healthy" && !silent) {
      const failing = [...failedCritical, ...failedMinor]
        .map((c) => `${c.target} (${c.detail})`)
        .join(", ");
      const summary = `[MDS] sitemap-status ${status.toUpperCase()} — ${failing}`;
      alerts.push(await notifySlack(`:rotating_light: ${summary}`));
      alerts.push(
        await notifyPagerDuty(SITE, summary, status === "unhealthy" ? "critical" : "warning", { checks }),
      );
      alerts.push(await notifyEmailWhatsApp(status, summary));
    }

    alerts.push(
      await persistRun({
        status,
        site: SITE,
        sitemap_urls: sitemapUrls,
        failed_critical: failedCritical.length,
        failed_minor: failedMinor.length,
        checks: checks.filter((c) => !c.ok),
        alerts,
        source: silent ? "auto" : "manual",
      }),
    );

    return new Response(
      JSON.stringify({
        status,
        checkedAt: new Date().toISOString(),
        site: SITE,
        indexnow: { ok: indexnow.ok, status: indexnow.status, file: INDEXNOW_KEY_FILE },
        sitemapUrls,
        checks,
        alerts,
        channels: {
          slack: Boolean(process.env['SLACK_ALERT_WEBHOOK_URL']),
          pagerduty: Boolean(process.env['PAGERDUTY_ROUTING_KEY']),
          email: Boolean(process.env['ADMIN_NOTIFICATION_EMAIL']),
        },
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("sitemap-status error", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

export default handler;
