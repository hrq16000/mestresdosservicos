#!/usr/bin/env tsx
/**
 * Gera reports/social-report.json + reports/social-report.html com tags
 * og/twitter/favicon e contexto detectado por rota a partir de dist/.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES, SITE } from "../src/seo/routesManifest";
import { detectRouteContext } from "../src/lib/routeContext";

const DIST = path.resolve("dist");
const REPORTS = path.resolve("reports");
const OG_THUMBS_DIR = path.join(REPORTS, "og-thumbs");
const EXPECTED_OG = `${SITE}/og-image.jpg`;

const TAGS = ["og:title","og:description","og:image","og:image:url","og:image:secure_url","og:url","twitter:card","twitter:image"] as const;
const FAVICON_FILES = ["/favicon.ico","/favicon-32.png","/favicon-16.png","/apple-touch-icon.png","/og-image.jpg","/logo.jpg"];

function htmlPath(route: string) {
  return route === "/" ? path.join(DIST, "index.html") : path.join(DIST, route.slice(1), "index.html");
}

function parseMeta(html: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /<meta\s+[^>]*?(?:property|name)=["']([^"']+)["'][^>]*?content=["']([^"']*)["'][^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out[m[1].toLowerCase()] = m[2];
  const t = html.match(/<title>([^<]*)<\/title>/i);
  if (t) out["title"] = t[1];
  return out;
}

async function fileExists(rel: string) {
  try { await fs.access(path.join(DIST, rel.replace(/^\//, ""))); return true; } catch { return false; }
}

await fs.mkdir(REPORTS, { recursive: true });
await fs.mkdir(OG_THUMBS_DIR, { recursive: true });
const rows = [] as Array<{
  path: string; status: "ok"|"warn"|"missing";
  meta: Record<string,string>;
  context: ReturnType<typeof detectRouteContext>;
  favicons: { href: string; ok: boolean }[];
  ogScreenshot?: string;
}>;

/** Baixa o og:image localmente para reports/og-thumbs/<hash>.jpg, garantindo
 *  que a prévia continue navegável mesmo sem rede ao abrir o relatório. */
async function captureOgThumb(ogUrl: string | undefined): Promise<string | undefined> {
  if (!ogUrl) return undefined;
  try {
    let buf: Buffer | undefined;
    if (ogUrl.startsWith("http")) {
      const res = await fetch(ogUrl);
      if (!res.ok) return undefined;
      buf = Buffer.from(await res.arrayBuffer());
    } else {
      const localPath = path.join(DIST, ogUrl.replace(/^\//, ""));
      try { buf = await fs.readFile(localPath); } catch { return undefined; }
    }
    if (!buf) return undefined;
    const ext = (ogUrl.match(/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i)?.[1] || "jpg").toLowerCase();
    // hash simples baseado na URL para deduplicar
    let h = 0;
    for (let i = 0; i < ogUrl.length; i++) h = (h * 31 + ogUrl.charCodeAt(i)) | 0;
    const name = `og-${(h >>> 0).toString(16)}.${ext === "jpeg" ? "jpg" : ext}`;
    await fs.writeFile(path.join(OG_THUMBS_DIR, name), buf);
    return `og-thumbs/${name}`;
  } catch {
    return undefined;
  }
}

for (const route of PRERENDER_ROUTES) {
  let html = "";
  try { html = await fs.readFile(htmlPath(route.path), "utf8"); } catch {}
  if (!html) {
    rows.push({ path: route.path, status: "missing", meta: {}, context: detectRouteContext(route.path), favicons: [] });
    continue;
  }
  const meta = parseMeta(html);
  const ok = meta["og:image"] === EXPECTED_OG && meta["twitter:image"] === EXPECTED_OG;
  const favicons = await Promise.all(FAVICON_FILES.map(async (f) => ({ href: f, ok: await fileExists(f) })));
  const ogScreenshot = await captureOgThumb(meta["og:image"]);
  rows.push({ path: route.path, status: ok ? "ok" : "warn", meta, context: detectRouteContext(route.path), favicons, ogScreenshot });
}

const summary = {
  generatedAt: new Date().toISOString(),
  expectedOg: EXPECTED_OG,
  total: rows.length,
  ok: rows.filter((r) => r.status === "ok").length,
  warn: rows.filter((r) => r.status === "warn").length,
  missing: rows.filter((r) => r.status === "missing").length,
};

await fs.writeFile(path.join(REPORTS, "social-report.json"), JSON.stringify({ summary, rows }, null, 2));

const tableRows = rows.map((r) => {
  const ctx = [
    r.context.service && `svc=${r.context.service}`,
    r.context.subService && `eq=${r.context.subService}`,
    r.context.city && `city=${r.context.city}`,
    r.context.neighborhood && `bairro=${r.context.neighborhood}`,
  ].filter(Boolean).join("<br>") || "—";
  const og = r.meta["og:image"] || "—";
  const tw = r.meta["twitter:image"] || "—";
  const thumbSrc = r.ogScreenshot || r.meta["og:image"];
  const img = thumbSrc
    ? `<a href="${thumbSrc}" target="_blank" rel="noreferrer"><img class="thumb" src="${thumbSrc}" alt="og preview" loading="lazy"></a>`
    : "—";
  return `<tr class="${r.status}"><td><code>${r.path}</code></td><td>${r.status}</td><td>${ctx}</td><td><code>${og}</code></td><td><code>${tw}</code></td><td>${img}</td></tr>`;
}).join("");

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Social Preview Report</title>
<style>
body{font:14px/1.5 system-ui;margin:24px;color:#111;background:#fafafa}
h1{margin:0 0 8px}.sum{margin:0 0 16px;color:#555}
table{border-collapse:collapse;width:100%;background:#fff}
th,td{border:1px solid #e5e5e5;padding:6px 8px;vertical-align:top;font-size:12px;text-align:left}
th{background:#f3f3f3;position:sticky;top:0}
tr.ok td:first-child{border-left:4px solid #16a34a}
tr.warn td:first-child{border-left:4px solid #eab308;background:#fffbeb}
tr.missing td:first-child{border-left:4px solid #dc2626;background:#fef2f2}
code{font:11px/1.4 ui-monospace,Menlo,monospace;color:#222;word-break:break-all}
img.thumb{max-width:120px;height:auto;border:1px solid #ddd}
</style></head><body>
<h1>Social preview report</h1>
<p class="sum">Gerado ${summary.generatedAt} — esperado <code>${EXPECTED_OG}</code><br>
${summary.ok} OK · ${summary.warn} divergentes · ${summary.missing} ausentes · ${summary.total} total</p>
<table><thead><tr><th>Rota</th><th>Status</th><th>Contexto</th><th>og:image</th><th>twitter:image</th><th>Preview</th></tr></thead>
<tbody>${tableRows}</tbody></table></body></html>`;

await fs.writeFile(path.join(REPORTS, "social-report.html"), html);
console.log(`Social report: ${summary.ok} ok / ${summary.warn} warn / ${summary.missing} missing (de ${summary.total})`);
if (summary.warn > 0 || summary.missing > 0) process.exitCode = 1;