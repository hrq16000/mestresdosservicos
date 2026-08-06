const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SITE = Deno.env.get("SITE_URL") ?? "https://www.mestredosservicos.com.br";
const INDEXNOW_KEY_FILE = "/3230f397867a870af9beb5f596be2737.txt";

const SITEMAPS = [
  "/sitemap-index.xml",
  "/sitemap.xml",
  "/sitemap-services.xml",
  "/sitemap-locations.xml",
  "/sitemap-neighborhoods.xml",
  "/sitemap-blog.xml",
  "/sitemap-facilities.xml",
  "/sitemap-premium.xml",
  "/robots.txt",
];

type Check = { target: string; ok: boolean; status: number; detail: string; critical: boolean };

async function probe(path: string, critical: boolean, expect?: RegExp): Promise<Check> {
  const url = `${SITE}${path}`;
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
  const hook = Deno.env.get("SLACK_ALERT_WEBHOOK_URL");
  if (!hook) return "slack: não configurado";
  const res = await fetch(hook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return `slack: ${res.status}`;
}

async function notifyPagerDuty(summary: string, severity: string, details: unknown) {
  const key = Deno.env.get("PAGERDUTY_ROUTING_KEY");
  if (!key) return "pagerduty: não configurado";
  const res = await fetch("https://events.pagerduty.com/v2/enqueue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      routing_key: key,
      event_action: "trigger",
      dedup_key: "mds-sitemap-status",
      payload: {
        summary,
        severity,
        source: SITE,
        component: "sitemap-status",
        custom_details: details,
      },
    }),
  });
  return `pagerduty: ${res.status}`;
}

async function notifyEmailWhatsApp(status: string, message: string) {
  try {
    const url = `${Deno.env.get("SUPABASE_URL")}/functions/v1/notify-admin`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""}`,
      },
      body: JSON.stringify({
        type: "frontend_error",
        alertEmail: true,
        alertWhatsApp: true,
        record: {
          type: `sitemap-status:${status}`,
          route: "/admin/sitemap-status",
          message,
          release: Deno.env.get("RELEASE") ?? "prod",
        },
      }),
    });
    return `notify-admin: ${res.status}`;
  } catch (e) {
    return `notify-admin: ${e instanceof Error ? e.message : String(e)}`;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const silent = Boolean((body as { silent?: boolean }).silent);

    const checks: Check[] = await Promise.all([
      // IndexNow é gate obrigatório: sem chave 200 o status nunca é healthy.
      probe(INDEXNOW_KEY_FILE, true, /^[a-f0-9]{8,}$/i),
      ...SITEMAPS.map((p) => probe(p, p === "/sitemap-index.xml" || p === "/sitemap.xml" || p === "/robots.txt")),
    ]);

    const indexnow = checks[0];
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
        await notifyPagerDuty(summary, status === "unhealthy" ? "critical" : "warning", { checks }),
      );
      alerts.push(await notifyEmailWhatsApp(status, summary));
    }

    return new Response(
      JSON.stringify({
        status,
        checkedAt: new Date().toISOString(),
        site: SITE,
        indexnow: { ok: indexnow.ok, status: indexnow.status, file: INDEXNOW_KEY_FILE },
        checks,
        alerts,
        channels: {
          slack: Boolean(Deno.env.get("SLACK_ALERT_WEBHOOK_URL")),
          pagerduty: Boolean(Deno.env.get("PAGERDUTY_ROUTING_KEY")),
          email: Boolean(Deno.env.get("ADMIN_NOTIFICATION_EMAIL")),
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
});
