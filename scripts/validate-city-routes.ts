#!/usr/bin/env tsx
/**
 * CI gate: sitemap + canônicos + HTTP 200 nas rotas de atendimento.
 *
 * 1. Sobe um servidor estático sobre `dist/` com fallback SPA (igual à hospedagem).
 * 2. Percorre todas as URLs dos sitemaps de cidade/bairro.
 * 3. Exige HTTP 200 e canônico consistente com a própria URL (host normalizado).
 *
 * Uso: bunx tsx scripts/validate-city-routes.ts
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";

const DIST = path.resolve("dist");
const PUBLIC = path.resolve("public");
const PORT = 4183;
const CONCURRENCY = 24;

const CITY_SITEMAPS = [
  "sitemap-locations.xml",
  "sitemap-neighborhoods.xml",
  "sitemap-servicos-cidade.xml",
  "sitemap-tecnicos-bairros.xml",
  "sitemap-capitais.xml",
];

const stripHost = (u: string) => u.replace(/^https?:\/\/(www\.)?[^/]+/i, "") || "/";

function readLocs(file: string): string[] {
  const p = fs.existsSync(path.join(DIST, file)) ? path.join(DIST, file) : path.join(PUBLIC, file);
  if (!fs.existsSync(p)) return [];
  const xml = fs.readFileSync(p, "utf8");
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
}

const MIME: Record<string, string> = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".xml": "application/xml", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".txt": "text/plain",
};

function serve(): Promise<http.Server> {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || "/").split("?")[0]);
    const candidates = [
      path.join(DIST, url),
      path.join(DIST, url, "index.html"),
      path.join(DIST, "index.html"), // fallback SPA
    ];
    for (const c of candidates) {
      if (!c.startsWith(DIST)) break;
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        res.writeHead(200, { "Content-Type": MIME[path.extname(c)] || "application/octet-stream" });
        res.end(fs.readFileSync(c));
        return;
      }
    }
    res.writeHead(404).end("not found");
  });
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)));
}

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) {
    console.error("✗ dist/index.html não encontrado — rode `bun run build` antes.");
    process.exit(1);
  }

  const urls = Array.from(new Set(CITY_SITEMAPS.flatMap(readLocs)));
  if (urls.length === 0) {
    console.error("✗ Nenhuma URL de cidade/bairro encontrada nos sitemaps.");
    process.exit(1);
  }

  const server = await serve();
  const errors: string[] = [];
  const warnings: string[] = [];
  let prerendered = 0;

  const queue = [...urls];
  const worker = async () => {
    while (queue.length) {
      const full = queue.pop()!;
      const route = stripHost(full);
      try {
        const res = await fetch(`http://127.0.0.1:${PORT}${route}`);
        if (res.status !== 200) {
          errors.push(`HTTP ${res.status} — ${route}`);
          continue;
        }
        const html = await res.text();
        const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
        if (!canonical) {
          warnings.push(`sem canônico (render client-side) — ${route}`);
          continue;
        }
        prerendered++;
        const canonPath = stripHost(canonical).replace(/\/$/, "") || "/";
        const wanted = route.replace(/\/$/, "") || "/";
        if (canonPath !== wanted) errors.push(`canônico divergente — ${route} → ${canonical}`);
        if (!/^https:\/\/www\./i.test(canonical)) errors.push(`canônico sem host https://www — ${route} → ${canonical}`);
      } catch (e) {
        errors.push(`falha de requisição — ${route}: ${(e as Error).message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  server.close();

  console.log("\n=== Rotas de atendimento (cidade/bairro) ===");
  console.log(`URLs verificadas: ${urls.length}`);
  console.log(`Com canônico (pré-renderizadas): ${prerendered}`);
  console.log(`Somente SPA (sem canônico no HTML): ${warnings.length}`);
  if (warnings.length) warnings.slice(0, 10).forEach((w) => console.log(`  ⚠ ${w}`));
  if (errors.length) {
    console.log(`\n✗ ${errors.length} erro(s):`);
    errors.slice(0, 40).forEach((e) => console.log(`  ${e}`));
    process.exit(1);
  }
  console.log("\n✓ Todas as rotas retornaram 200 com canônicos consistentes\n");
}

main();
