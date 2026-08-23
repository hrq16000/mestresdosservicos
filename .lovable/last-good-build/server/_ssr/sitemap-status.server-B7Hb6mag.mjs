import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/sitemap-status.server-B7Hb6mag.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
var INDEXNOW_KEY_FILE = "/3230f397867a870af9beb5f596be2737.txt";
var SITEMAPS = [
	"/sitemap-index.xml",
	"/sitemap.xml",
	"/sitemap-auto.xml",
	"/sitemap-services.xml",
	"/sitemap-locations.xml",
	"/sitemap-neighborhoods.xml",
	"/sitemap-blog.xml",
	"/sitemap-facilities.xml",
	"/sitemap-premium.xml",
	"/robots.txt"
];
/** Páginas de maior tráfego orgânico — monitoradas contra 404/redirect/canônico. */
var KEY_PAGES = [
	"/",
	"/assistencia-tecnica-sao-jose-dos-pinhais",
	"/conserto-tv-sao-jose-dos-pinhais",
	"/conserto-tv-pinhais",
	"/hidraulica",
	"/cftv",
	"/eletrica",
	"/informatica",
	"/precos",
	"/facilities"
];
/** Quantas URLs do sitemap são sorteadas e testadas a cada execução. */
var SAMPLE_SIZE = 12;
var canonicalOf = (html) => html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ?? "";
/** Verifica 404, redirect inesperado e canônico autorreferente de uma página. */
async function probePage(site, path, critical) {
	const url = `${site}${path}`;
	try {
		const head = await fetch(url, {
			redirect: "manual",
			headers: { "User-Agent": "MDS-SeoMonitor/1.0" }
		});
		if (head.status >= 300 && head.status < 400) return {
			target: path,
			ok: false,
			status: head.status,
			detail: `redirect para ${head.headers.get("location") ?? "?"}`,
			critical
		};
		const html = await head.text();
		if (head.status !== 200) return {
			target: path,
			ok: false,
			status: head.status,
			detail: `HTTP ${head.status}`,
			critical
		};
		if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html)) return {
			target: path,
			ok: false,
			status: 200,
			detail: "marcada como noindex",
			critical
		};
		const canonical = canonicalOf(html);
		const expected = `${site}${path === "/" ? "" : path}`;
		const canonicalOk = canonical.replace(/\/$/, "") === expected.replace(/\/$/, "") || canonical === "";
		if (!canonicalOk && canonical.replace(/\/$/, "") === site.replace(/\/$/, "")) return {
			target: path,
			ok: true,
			status: 200,
			detail: "200 · shell SPA (canonical aplicado no cliente)",
			critical: false
		};
		return {
			target: path,
			ok: canonicalOk,
			status: 200,
			detail: canonicalOk ? `200 · canônico ${canonical || "(herdado)"}` : `canônico divergente: ${canonical}`,
			critical
		};
	} catch (e) {
		return {
			target: path,
			ok: false,
			status: 0,
			detail: e instanceof Error ? e.message : String(e),
			critical
		};
	}
}
/** Sorteia URLs do sitemap-index e valida cada uma (detecta 404 em massa). */
async function sampleSitemapUrls(site) {
	try {
		const files = [...(await (await fetch(`${site}/sitemap-index.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
		const all = [];
		for (const file of files) {
			const xml = await (await fetch(file)).text();
			all.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
		}
		const sample = all.sort(() => Math.random() - .5).slice(0, SAMPLE_SIZE);
		return {
			checks: await Promise.all(sample.map((u) => probePage(site, new URL(u).pathname, false))),
			total: all.length
		};
	} catch (e) {
		return {
			checks: [{
				target: "/sitemap-index.xml (amostragem)",
				ok: false,
				status: 0,
				detail: e instanceof Error ? e.message : String(e),
				critical: true
			}],
			total: 0
		};
	}
}
async function probe(site, path, critical, expect) {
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
		return {
			target: path,
			ok,
			status: res.status,
			detail,
			critical
		};
	} catch (e) {
		return {
			target: path,
			ok: false,
			status: 0,
			detail: e instanceof Error ? e.message : String(e),
			critical
		};
	}
}
async function notifySlack(text) {
	const hook = processModule.env["SLACK_ALERT_WEBHOOK_URL"];
	if (!hook) return "slack: não configurado";
	return `slack: ${(await fetch(hook, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ text })
	})).status}`;
}
async function notifyPagerDuty(site, summary, severity, details) {
	const key = processModule.env["PAGERDUTY_ROUTING_KEY"];
	if (!key) return "pagerduty: não configurado";
	return `pagerduty: ${(await fetch("https://events.pagerduty.com/v2/enqueue", {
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
				custom_details: details
			}
		})
	})).status}`;
}
async function notifyEmailWhatsApp(status, message) {
	try {
		const url = `${processModule.env["SUPABASE_URL"]}/functions/v1/notify-admin`;
		return `notify-admin: ${(await fetch(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${processModule.env["SUPABASE_SERVICE_ROLE_KEY"] ?? ""}`
			},
			body: JSON.stringify({
				type: "frontend_error",
				alertEmail: true,
				alertWhatsApp: true,
				record: {
					type: `sitemap-status:${status}`,
					route: "/admin/sitemap-status",
					message,
					release: processModule.env["RELEASE"] ?? "prod"
				}
			})
		})).status}`;
	} catch (e) {
		return `notify-admin: ${e instanceof Error ? e.message : String(e)}`;
	}
}
/** Grava a execução no histórico (tabela seo_health_runs). */
async function persistRun(row) {
	const url = processModule.env["SUPABASE_URL"];
	const key = processModule.env["SUPABASE_SERVICE_ROLE_KEY"];
	if (!url || !key) return "history: credenciais ausentes";
	try {
		return `history: ${(await fetch(`${url}/rest/v1/seo_health_runs`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				apikey: key,
				Authorization: `Bearer ${key}`,
				Prefer: "return=minimal"
			},
			body: JSON.stringify(row)
		})).status}`;
	} catch (e) {
		return `history: ${e instanceof Error ? e.message : String(e)}`;
	}
}
var handler = async (req) => {
	const SITE = processModule.env["SITE_URL"] ?? "https://www.mestredosservicos.com.br";
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	try {
		const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
		const silent = Boolean(body.silent);
		const infra = await Promise.all([probe(SITE, INDEXNOW_KEY_FILE, true, /^[a-f0-9]{8,}$/i), ...SITEMAPS.map((p) => probe(SITE, p, p === "/sitemap-index.xml" || p === "/sitemap.xml" || p === "/robots.txt"))]);
		const pages = await Promise.all(KEY_PAGES.map((p) => probePage(SITE, p, true)));
		const { checks: sampled, total: sitemapUrls } = await sampleSitemapUrls(SITE);
		const checks = [
			...infra,
			...pages,
			...sampled
		];
		const indexnow = infra[0];
		const failedCritical = checks.filter((c) => !c.ok && c.critical);
		const failedMinor = checks.filter((c) => !c.ok && !c.critical);
		const status = failedCritical.length > 0 ? "unhealthy" : failedMinor.length > 0 ? "degraded" : "healthy";
		const alerts = [];
		if (status !== "healthy" && !silent) {
			const failing = [...failedCritical, ...failedMinor].map((c) => `${c.target} (${c.detail})`).join(", ");
			const summary = `[MDS] sitemap-status ${status.toUpperCase()} — ${failing}`;
			alerts.push(await notifySlack(`:rotating_light: ${summary}`));
			alerts.push(await notifyPagerDuty(SITE, summary, status === "unhealthy" ? "critical" : "warning", { checks }));
			alerts.push(await notifyEmailWhatsApp(status, summary));
		}
		alerts.push(await persistRun({
			status,
			site: SITE,
			sitemap_urls: sitemapUrls,
			failed_critical: failedCritical.length,
			failed_minor: failedMinor.length,
			checks: checks.filter((c) => !c.ok),
			alerts,
			source: silent ? "auto" : "manual"
		}));
		return new Response(JSON.stringify({
			status,
			checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
			site: SITE,
			indexnow: {
				ok: indexnow.ok,
				status: indexnow.status,
				file: INDEXNOW_KEY_FILE
			},
			sitemapUrls,
			checks,
			alerts,
			channels: {
				slack: Boolean(processModule.env["SLACK_ALERT_WEBHOOK_URL"]),
				pagerduty: Boolean(processModule.env["PAGERDUTY_ROUTING_KEY"]),
				email: Boolean(processModule.env["ADMIN_NOTIFICATION_EMAIL"])
			}
		}), {
			status: 200,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		console.error("sitemap-status error", msg);
		return new Response(JSON.stringify({ error: msg }), {
			status: 500,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	}
};
//#endregion
export { handler as default };
