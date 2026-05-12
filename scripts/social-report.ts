#!/usr/bin/env tsx
/**
 * reports/social-report.{json,html} com:
 * - tags og/twitter por rota (do dist/)
 * - diff apex vs www por tag (best-effort, em CI online; gated por env
 *   SOCIAL_REPORT_REMOTE=1 para evitar custo de rede no build padrão)
 * - thumbnails de og:image baixados em paralelo com:
 *     - limite de concorrência (4)
 *     - dedup por URL (mesmo og:image baixa só 1×)
 *     - cache em disco entre execuções (pula download se já existe)
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES, SITE } from "../src/seo/routesManifest";
import { detectRouteContext } from "../src/lib/routeContext";

const DIST = path.resolve("dist");
const REPORTS = path.resolve("reports");
const OG_THUMBS_DIR = path.join(REPORTS, "og-thumbs");
const EXPECTED_OG = `${SITE}/og-image.jpg`;
const REMOTE = process.env.SOCIAL_REPORT_REMOTE === "1";
const APEX = "https://mestredosservicos.com.br";
const WWW = "https://www.mestredosservicos.com.br";

const TAGS = [
  "og:title","og:description","og:image","og:image:url","og:image:secure_url",
  "og:url","twitter:card","twitter:image","twitter:title","twitter:description",
] as const;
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

// ---------- og-thumbnail downloader: cache + dedup + concurrency ----------
const ogCache = new Map<string, Promise<string | undefined>>();
let active = 0;
const queue: Array<() => void> = [];
const MAX_CONCURRENT = 4;

function acquire(): Promise<void> {
  if (active < MAX_CONCURRENT) { active++; return Promise.resolve(); }
  return new Promise((res) => queue.push(() => { active++; res(); }));
}
function release() {
  active--;
  const next = queue.shift();
  if (next) next();
}

function thumbName(ogUrl: string) {
  let h = 0;
  for (let i = 0; i < ogUrl.length; i++) h = (h * 31 + ogUrl.charCodeAt(i)) | 0;
  const ext = (ogUrl.match(/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i)?.[1] || "jpg").toLowerCase();
  return `og-${(h >>> 0).toString(16)}.${ext === "jpeg" ? "jpg" : ext}`;
}

async function captureOgThumb(ogUrl: string | undefined): Promise<string | undefined> {
  if (!ogUrl) return undefined;
  const cached = ogCache.get(ogUrl);
  if (cached) return cached;
  const task = (async () => {
    const name = thumbName(ogUrl);
    const out = path.join(OG_THUMBS_DIR, name);
    // cache em disco
    try { await fs.access(out); return `og-thumbs/${name}`; } catch {}
    await acquire();
    try {
      let buf: Buffer | undefined;
      if (ogUrl.startsWith("http")) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        try {
          const res = await fetch(ogUrl, { signal: ctrl.signal });
          if (!res.ok) return undefined;
          buf = Buffer.from(await res.arrayBuffer());
        } finally { clearTimeout(timer); }
      } else {
        try { buf = await fs.readFile(path.join(DIST, ogUrl.replace(/^\//, ""))); } catch { return undefined; }
      }
      if (!buf) return undefined;
      await fs.writeFile(out, buf);
      return `og-thumbs/${name}`;
    } catch { return undefined; }
    finally { release(); }
  })();
  ogCache.set(ogUrl, task);
  return task;
}

// ---------- apex vs www remote diff (best-effort) ----------
type RemoteDiff = { tag: string; apex?: string; www?: string };
async function diffRemote(route: string): Promise<{ apexStatus?: number; wwwStatus?: number; diffs: RemoteDiff[] } | null> {
  if (!REMOTE) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const [a, w] = await Promise.all([
      fetch(`${APEX}${route}`, { redirect: "manual", signal: ctrl.signal }).then(async (r) => ({ status: r.status, html: r.status >= 300 && r.status < 400 ? "" : await r.text() })).catch(() => null),
      fetch(`${WWW}${route}`, { redirect: "manual", signal: ctrl.signal }).then(async (r) => ({ status: r.status, html: r.status >= 300 && r.status < 400 ? "" : await r.text() })).catch(() => null),
    ]);
    clearTimeout(timer);
    if (!a || !w) return null;
    const am = a.html ? parseMeta(a.html) : {};
    const wm = w.html ? parseMeta(w.html) : {};
    const diffs: RemoteDiff[] = [];
    for (const t of TAGS) {
      const av = am[t]; const wv = wm[t];
      if (av !== wv) diffs.push({ tag: t, apex: av, www: wv });
    }
    return { apexStatus: a.status, wwwStatus: w.status, diffs };
  } catch { clearTimeout(timer); return null; }
}

// ---------- main ----------
const rows: Array<{
  path: string; status: "ok"|"warn"|"missing";
  meta: Record<string,string>;
  context: ReturnType<typeof detectRouteContext>;
  favicons: { href: string; ok: boolean }[];
  ogScreenshot?: string;
  remote?: { apexStatus?: number; wwwStatus?: number; diffs: RemoteDiff[] };
}> = [];

// processa rotas com concorrência (network heavy)
const tasks = PRERENDER_ROUTES.map((route) => async () => {
  let html = "";
  try { html = await fs.readFile(htmlPath(route.path), "utf8"); } catch {}
  if (!html) {
    rows.push({ path: route.path, status: "missing", meta: {}, context: detectRouteContext(route.path), favicons: [] });
    return;
  }
  const meta = parseMeta(html);
  const ok = meta["og:image"] === EXPECTED_OG && meta["twitter:image"] === EXPECTED_OG;
  const favicons = await Promise.all(FAVICON_FILES.map(async (f) => ({ href: f, ok: await fileExists(f) })));
  const [ogScreenshot, remote] = await Promise.all([
    captureOgThumb(meta["og:image"]),
    diffRemote(route.path),
  ]);
  rows.push({
    path: route.path,
    status: ok ? "ok" : "warn",
    meta, context: detectRouteContext(route.path), favicons, ogScreenshot,
    ...(remote ? { remote } : {}),
  });
});
// run with same concurrency limit
const BATCH = 6;
for (let i = 0; i < tasks.length; i += BATCH) {
  await Promise.all(tasks.slice(i, i + BATCH).map((fn) => fn()));
}

const totalRemoteDiffs = rows.reduce((acc, r) => acc + (r.remote?.diffs.length || 0), 0);
const summary = {
  generatedAt: new Date().toISOString(),
  expectedOg: EXPECTED_OG,
  total: rows.length,
  ok: rows.filter((r) => r.status === "ok").length,
  warn: rows.filter((r) => r.status === "warn").length,
  missing: rows.filter((r) => r.status === "missing").length,
  ogThumbsCached: ogCache.size,
  remoteEnabled: REMOTE,
  remoteDivergences: totalRemoteDiffs,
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
  const diffCell = r.remote
    ? (r.remote.diffs.length
        ? `<details><summary>${r.remote.diffs.length} diff(s)</summary>` +
          r.remote.diffs.map((d) => `<div><b>${d.tag}</b><br>apex: <code>${d.apex || "—"}</code><br>www: <code>${d.www || "—"}</code></div>`).join("<hr>") +
          `</details>`
        : `<span style="color:#16a34a">apex≡www</span>`)
    : "—";
  return `<tr class="${r.status}"><td><code>${r.path}</code></td><td>${r.status}</td><td>${ctx}</td><td><code>${og}</code></td><td><code>${tw}</code></td><td>${img}</td><td>${diffCell}</td></tr>`;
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
details{cursor:pointer}details summary{font-weight:600}
hr{border:0;border-top:1px dashed #ddd;margin:6px 0}
</style></head><body>
<h1>Social preview report</h1>
<p class="sum">Gerado ${summary.generatedAt} — esperado <code>${EXPECTED_OG}</code><br>
${summary.ok} OK · ${summary.warn} divergentes · ${summary.missing} ausentes · ${summary.total} total<br>
og-thumbs em cache: ${summary.ogThumbsCached} · diff apex/www: ${REMOTE ? `${totalRemoteDiffs} divergência(s)` : "desabilitado (set SOCIAL_REPORT_REMOTE=1)"}</p>
<table><thead><tr><th>Rota</th><th>Status</th><th>Contexto</th><th>og:image</th><th>twitter:image</th><th>Preview</th><th>apex vs www</th></tr></thead>
<tbody>${tableRows}</tbody></table></body></html>`;

await fs.writeFile(path.join(REPORTS, "social-report.html"), html);
console.log(`Social report: ${summary.ok} ok / ${summary.warn} warn / ${summary.missing} missing (de ${summary.total}); og-thumbs únicos=${ogCache.size}; remote diffs=${totalRemoteDiffs}`);
if (summary.warn > 0 || summary.missing > 0) process.exitCode = 1;
