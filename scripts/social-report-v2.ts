#!/usr/bin/env tsx
/**
 * social-report v2
 * Varre dist/ + (opcional) remoto, gera reports/social-report-v2.{json,html,csv} com:
 * - og:image / twitter:image / favicon link tags por rota
 * - HEAD probe da og:image (status, content-type, content-length)
 * - dimensões reais via sharp (quando local ou baixado)
 * - validação de og:image:alt, twitter:card=summary_large_image
 * - canonical + og:url consistency
 * - reutiliza thumbnails baixados no social-report v1 quando existirem
 *
 * Uso:
 *   bun run report:social:v2
 *   SOCIAL_REPORT_REMOTE=1 bun run report:social:v2   # baixa og:image remoto
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { PRERENDER_ROUTES, SITE } from "../src/seo/routesManifest";

const DIST = path.resolve("dist");
const REPORTS = path.resolve("reports");
const OG_THUMBS_DIR = path.join(REPORTS, "og-thumbs-v2");
const EXPECTED_OG = `${SITE}/og-image.jpg`;
const REMOTE = process.env.SOCIAL_REPORT_REMOTE === "1";

const FAVICON_FILES = [
  "/favicon.ico",
  "/favicon-32.png",
  "/favicon-16.png",
  "/apple-touch-icon.png",
];
const RECOMMENDED_OG_W = 1200;
const RECOMMENDED_OG_H = 630;

type MetaMap = Record<string, string>;
type LinkRel = { rel: string; href: string; sizes?: string; type?: string };

function htmlPath(route: string) {
  return route === "/"
    ? path.join(DIST, "index.html")
    : path.join(DIST, route.slice(1), "index.html");
}

function parseMeta(html: string): MetaMap {
  const out: MetaMap = {};
  const re =
    /<meta\s+[^>]*?(?:property|name)=["']([^"']+)["'][^>]*?content=["']([^"']*)["'][^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out[m[1].toLowerCase()] = m[2];
  const t = html.match(/<title>([^<]*)<\/title>/i);
  if (t) out["title"] = t[1];
  return out;
}

function parseLinks(html: string): LinkRel[] {
  const out: LinkRel[] = [];
  const re = /<link\s+([^>]+?)\/?>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const attrs = m[1];
    const rel = /\brel=["']([^"']+)["']/i.exec(attrs)?.[1];
    const href = /\bhref=["']([^"']+)["']/i.exec(attrs)?.[1];
    if (!rel || !href) continue;
    out.push({
      rel: rel.toLowerCase(),
      href,
      sizes: /\bsizes=["']([^"']+)["']/i.exec(attrs)?.[1],
      type: /\btype=["']([^"']+)["']/i.exec(attrs)?.[1],
    });
  }
  return out;
}

async function fileExists(rel: string) {
  try {
    await fs.access(path.join(DIST, rel.replace(/^\//, "")));
    return true;
  } catch {
    return false;
  }
}

async function readBuffer(rel: string): Promise<Buffer | null> {
  try {
    return await fs.readFile(path.join(DIST, rel.replace(/^\//, "")));
  } catch {
    return null;
  }
}

type ImageProbe = {
  source: "local" | "remote" | "missing";
  status?: number;
  contentType?: string;
  bytes?: number;
  width?: number;
  height?: number;
  thumbPath?: string;
  error?: string;
};

const probeCache = new Map<string, Promise<ImageProbe>>();

async function probeOgImage(url: string | undefined): Promise<ImageProbe> {
  if (!url) return { source: "missing", error: "no og:image" };
  const cached = probeCache.get(url);
  if (cached) return cached;
  const task = (async (): Promise<ImageProbe> => {
    let buf: Buffer | null = null;
    let contentType: string | undefined;
    let status: number | undefined;
    let source: ImageProbe["source"] = "missing";

    if (url.startsWith("http")) {
      // tenta achar local equivalente (mesmo SITE)
      if (url.startsWith(SITE)) {
        const local = url.slice(SITE.length);
        buf = await readBuffer(local);
        if (buf) {
          source = "local";
          contentType =
            local.endsWith(".png")
              ? "image/png"
              : local.endsWith(".webp")
                ? "image/webp"
                : "image/jpeg";
        }
      }
      if (!buf && REMOTE) {
        try {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 8000);
          const res = await fetch(url, { signal: ctrl.signal });
          clearTimeout(t);
          status = res.status;
          contentType = res.headers.get("content-type") || undefined;
          if (res.ok) {
            buf = Buffer.from(await res.arrayBuffer());
            source = "remote";
          }
        } catch (e) {
          return { source: "missing", error: (e as Error).message };
        }
      }
    } else {
      buf = await readBuffer(url);
      if (buf) source = "local";
    }

    if (!buf) {
      return { source: "missing", status, contentType, error: "image not fetched" };
    }

    // dimensões + thumb
    let width: number | undefined;
    let height: number | undefined;
    let thumbPath: string | undefined;
    try {
      const meta = await sharp(buf).metadata();
      width = meta.width;
      height = meta.height;
      const thumb = await sharp(buf).resize(480, 252, { fit: "inside" }).jpeg({ quality: 70 }).toBuffer();
      const name = `og-${Buffer.from(url).toString("base64url").slice(0, 24)}.jpg`;
      const out = path.join(OG_THUMBS_DIR, name);
      await fs.writeFile(out, thumb);
      thumbPath = `og-thumbs-v2/${name}`;
    } catch (e) {
      return { source, status, contentType, bytes: buf.length, error: `sharp: ${(e as Error).message}` };
    }

    return { source, status, contentType, bytes: buf.length, width, height, thumbPath };
  })();
  probeCache.set(url, task);
  return task;
}

type Issue = { level: "error" | "warn"; code: string; msg: string };

function validateRoute(opts: {
  routePath: string;
  meta: MetaMap;
  links: LinkRel[];
  favicons: { href: string; ok: boolean }[];
  ogProbe: ImageProbe;
}): Issue[] {
  const { routePath, meta, links, favicons, ogProbe } = opts;
  const issues: Issue[] = [];
  const push = (level: "error" | "warn", code: string, msg: string) =>
    issues.push({ level, code, msg });

  // tags básicas
  if (!meta["og:title"]) push("error", "og:title.missing", "og:title ausente");
  if (!meta["og:description"]) push("error", "og:desc.missing", "og:description ausente");
  if (!meta["og:image"]) push("error", "og:image.missing", "og:image ausente");
  if (!meta["twitter:image"]) push("error", "twitter:image.missing", "twitter:image ausente");
  if (!meta["twitter:card"]) push("warn", "twitter:card.missing", "twitter:card ausente (use summary_large_image)");
  else if (meta["twitter:card"] !== "summary_large_image")
    push("warn", "twitter:card.format", `twitter:card=${meta["twitter:card"]} (preferir summary_large_image)`);
  if (!meta["og:image:alt"]) push("warn", "og:image:alt.missing", "og:image:alt ausente (acessibilidade)");

  // canonical x og:url
  const canonical = links.find((l) => l.rel === "canonical")?.href;
  if (!canonical) push("error", "canonical.missing", "<link rel=canonical> ausente");
  if (canonical && meta["og:url"] && canonical !== meta["og:url"])
    push("warn", "url.mismatch", `canonical (${canonical}) ≠ og:url (${meta["og:url"]})`);
  if (canonical && !canonical.startsWith(SITE))
    push("warn", "canonical.host", `canonical fora de ${SITE}: ${canonical}`);

  // og:image probe
  if (ogProbe.source === "missing")
    push("error", "og:image.unreachable", `og:image não encontrado (${ogProbe.error || "—"})`);
  if (ogProbe.width && ogProbe.height) {
    if (ogProbe.width < RECOMMENDED_OG_W || ogProbe.height < RECOMMENDED_OG_H)
      push("warn", "og:image.size", `${ogProbe.width}x${ogProbe.height} < ${RECOMMENDED_OG_W}x${RECOMMENDED_OG_H} recomendado`);
    const ratio = ogProbe.width / ogProbe.height;
    if (Math.abs(ratio - 1.91) > 0.15)
      push("warn", "og:image.ratio", `aspect ${ratio.toFixed(2)} ≠ 1.91:1`);
  }
  if (ogProbe.bytes && ogProbe.bytes > 5 * 1024 * 1024)
    push("warn", "og:image.bytes", `og:image grande (${(ogProbe.bytes / 1024 / 1024).toFixed(1)}MB)`);

  // favicons no disco
  for (const f of favicons) {
    if (!f.ok) push("warn", "favicon.file.missing", `arquivo ${f.href} ausente em dist/`);
  }
  // favicon link no head
  const hasIconLink = links.some((l) => /icon/.test(l.rel));
  if (!hasIconLink) push("warn", "favicon.link.missing", "<link rel=icon> ausente no <head>");
  const hasAppleLink = links.some((l) => l.rel === "apple-touch-icon");
  if (!hasAppleLink) push("warn", "favicon.apple.missing", "<link rel=apple-touch-icon> ausente");

  void routePath;
  return issues;
}

// ---------- main ----------
await fs.mkdir(REPORTS, { recursive: true });
await fs.mkdir(OG_THUMBS_DIR, { recursive: true });

type Row = {
  path: string;
  status: "ok" | "warn" | "error" | "missing-html";
  meta: MetaMap;
  links: LinkRel[];
  favicons: { href: string; ok: boolean }[];
  ogProbe?: ImageProbe;
  issues: Issue[];
};

const rows: Row[] = [];
const BATCH = 6;
const tasks = PRERENDER_ROUTES.map((route) => async () => {
  let html = "";
  try {
    html = await fs.readFile(htmlPath(route.path), "utf8");
  } catch {}
  if (!html) {
    rows.push({
      path: route.path,
      status: "missing-html",
      meta: {},
      links: [],
      favicons: [],
      issues: [{ level: "error", code: "html.missing", msg: "HTML não pré-renderizado em dist/" }],
    });
    return;
  }
  const meta = parseMeta(html);
  const links = parseLinks(html);
  const favicons = await Promise.all(
    FAVICON_FILES.map(async (f) => ({ href: f, ok: await fileExists(f) })),
  );
  const ogProbe = await probeOgImage(meta["og:image"]);
  const issues = validateRoute({ routePath: route.path, meta, links, favicons, ogProbe });
  const hasError = issues.some((i) => i.level === "error");
  const hasWarn = issues.some((i) => i.level === "warn");
  rows.push({
    path: route.path,
    status: hasError ? "error" : hasWarn ? "warn" : "ok",
    meta,
    links,
    favicons,
    ogProbe,
    issues,
  });
});
for (let i = 0; i < tasks.length; i += BATCH) {
  await Promise.all(tasks.slice(i, i + BATCH).map((fn) => fn()));
}

// agregados de issues
const issueAgg = new Map<string, number>();
for (const r of rows) for (const i of r.issues) issueAgg.set(i.code, (issueAgg.get(i.code) || 0) + 1);

const summary = {
  generatedAt: new Date().toISOString(),
  expectedOg: EXPECTED_OG,
  total: rows.length,
  ok: rows.filter((r) => r.status === "ok").length,
  warn: rows.filter((r) => r.status === "warn").length,
  error: rows.filter((r) => r.status === "error").length,
  missingHtml: rows.filter((r) => r.status === "missing-html").length,
  remoteEnabled: REMOTE,
  uniqueOgImages: probeCache.size,
  issueCounts: Object.fromEntries(
    [...issueAgg.entries()].sort((a, b) => b[1] - a[1]),
  ),
};

await fs.writeFile(
  path.join(REPORTS, "social-report-v2.json"),
  JSON.stringify({ summary, rows }, null, 2),
);

// CSV (1 linha por rota)
const csvLines: string[] = [
  "path,status,issues,og_image,og_w,og_h,og_bytes,twitter_card,canonical",
];
for (const r of rows) {
  const og = r.meta["og:image"] || "";
  csvLines.push(
    [
      r.path,
      r.status,
      r.issues.length,
      og,
      r.ogProbe?.width ?? "",
      r.ogProbe?.height ?? "",
      r.ogProbe?.bytes ?? "",
      r.meta["twitter:card"] || "",
      r.links.find((l) => l.rel === "canonical")?.href || "",
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(","),
  );
}
await fs.writeFile(path.join(REPORTS, "social-report-v2.csv"), csvLines.join("\n"));

// HTML
const issueRows = Object.entries(summary.issueCounts)
  .map(([code, n]) => `<tr><td><code>${code}</code></td><td>${n}</td></tr>`)
  .join("");

const tableRows = rows
  .map((r) => {
    const og = r.meta["og:image"] || "—";
    const tw = r.meta["twitter:image"] || "—";
    const dims = r.ogProbe?.width
      ? `${r.ogProbe.width}×${r.ogProbe.height}`
      : "—";
    const bytes = r.ogProbe?.bytes
      ? `${(r.ogProbe.bytes / 1024).toFixed(0)}KB`
      : "—";
    const thumb = r.ogProbe?.thumbPath
      ? `<a href="${r.ogProbe.thumbPath}" target="_blank"><img class="thumb" src="${r.ogProbe.thumbPath}" loading="lazy"></a>`
      : "—";
    const issues = r.issues.length
      ? `<details><summary>${r.issues.length} issue(s)</summary>${r.issues
          .map(
            (i) =>
              `<div class="i ${i.level}"><b>${i.level}</b> · <code>${i.code}</code> — ${i.msg}</div>`,
          )
          .join("")}</details>`
      : `<span style="color:#16a34a">ok</span>`;
    return `<tr class="${r.status}"><td><code>${r.path}</code></td><td>${r.status}</td><td><code>${og}</code></td><td><code>${tw}</code></td><td>${dims}<br><small>${bytes}</small></td><td>${thumb}</td><td>${issues}</td></tr>`;
  })
  .join("");

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Social Preview v2</title>
<style>
body{font:14px/1.5 system-ui;margin:24px;color:#111;background:#fafafa}
h1{margin:0 0 4px}h2{margin:20px 0 6px;font-size:15px}
.sum{margin:0 0 12px;color:#444}
table{border-collapse:collapse;width:100%;background:#fff;margin-bottom:12px}
th,td{border:1px solid #e5e5e5;padding:6px 8px;vertical-align:top;font-size:12px;text-align:left}
th{background:#f3f3f3;position:sticky;top:0}
tr.ok td:first-child{border-left:4px solid #16a34a}
tr.warn td:first-child{border-left:4px solid #eab308;background:#fffbeb}
tr.error td:first-child{border-left:4px solid #dc2626;background:#fef2f2}
tr.missing-html td:first-child{border-left:4px solid #6b7280;background:#f3f4f6}
code{font:11px/1.4 ui-monospace,Menlo,monospace;color:#222;word-break:break-all}
img.thumb{max-width:160px;height:auto;border:1px solid #ddd}
.i{padding:2px 0}.i.error{color:#b91c1c}.i.warn{color:#a16207}
details{cursor:pointer}details summary{font-weight:600}
</style></head><body>
<h1>Social preview report v2</h1>
<p class="sum">Gerado ${summary.generatedAt} — esperado <code>${EXPECTED_OG}</code><br>
${summary.ok} ok · ${summary.warn} warn · ${summary.error} error · ${summary.missingHtml} sem HTML · ${summary.total} total · og únicos: ${summary.uniqueOgImages} · remoto: ${REMOTE ? "on" : "off (set SOCIAL_REPORT_REMOTE=1)"}</p>
<h2>Top issues</h2>
<table><thead><tr><th>Código</th><th>Ocorrências</th></tr></thead><tbody>${issueRows || `<tr><td colspan=2>nenhum</td></tr>`}</tbody></table>
<h2>Por rota</h2>
<table><thead><tr><th>Rota</th><th>Status</th><th>og:image</th><th>twitter:image</th><th>Dim/Peso</th><th>Preview</th><th>Issues</th></tr></thead>
<tbody>${tableRows}</tbody></table>
</body></html>`;

await fs.writeFile(path.join(REPORTS, "social-report-v2.html"), html);

// ---------- slim JSON + thumbs para o painel /admin/seo-status ----------
const PUBLIC_REPORTS = path.resolve("public/reports");
const PUBLIC_THUMBS = path.join(PUBLIC_REPORTS, "og-thumbs-v2");
await fs.mkdir(PUBLIC_THUMBS, { recursive: true });
const slim = {
  summary,
  rows: rows.map((r) => ({
    path: r.path,
    status: r.status,
    title: r.meta["og:title"] || r.meta["title"] || "",
    description: r.meta["og:description"] || r.meta["description"] || "",
    ogImage: r.meta["og:image"] || "",
    twitterImage: r.meta["twitter:image"] || "",
    twitterCard: r.meta["twitter:card"] || "",
    canonical: r.links.find((l) => l.rel === "canonical")?.href || "",
    ogUrl: r.meta["og:url"] || "",
    ogAlt: r.meta["og:image:alt"] || "",
    width: r.ogProbe?.width,
    height: r.ogProbe?.height,
    bytes: r.ogProbe?.bytes,
    thumb: r.ogProbe?.thumbPath || "",
    issues: r.issues,
  })),
};
await fs.writeFile(
  path.join(PUBLIC_REPORTS, "social-report-v2.json"),
  JSON.stringify(slim),
);
try {
  const thumbs = await fs.readdir(OG_THUMBS_DIR);
  for (const t of thumbs) {
    await fs.copyFile(path.join(OG_THUMBS_DIR, t), path.join(PUBLIC_THUMBS, t));
  }
} catch {}

console.log(
  `social-report v2: ${summary.ok} ok / ${summary.warn} warn / ${summary.error} error / ${summary.missingHtml} sem-html (de ${summary.total}); og únicos=${summary.uniqueOgImages}`,
);
if (summary.error > 0) process.exitCode = 1;
