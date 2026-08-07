#!/usr/bin/env tsx
/**
 * Normaliza os sitemaps antes do build:
 *  1. Remove URLs que não correspondem a nenhuma rota do App (evita 404 no GSC)
 *     e URLs com fragmento (#) — inválidas em sitemap.
 *  2. Deduplica URLs entre os sitemaps temáticos (mantém a primeira ocorrência).
 *  3. Reescreve sitemap-index.xml e publica o mesmo índice em sitemap.xml
 *     (URL já submetida ao Google Search Console).
 */
import fs from "node:fs";
import path from "node:path";

const SITE = "https://www.mestredosservicos.com.br";
const ROOT = path.resolve(process.cwd(), "public");
const TODAY = new Date().toISOString().slice(0, 10);

const appSource = fs.readFileSync(path.resolve(process.cwd(), "src/App.tsx"), "utf8");
const routes = Array.from(appSource.matchAll(/path="([^"]+)"/g)).map((m) => m[1]);
const staticRoutes = new Set(routes.filter((r) => !r.includes(":") && !r.includes("*")));
const dynamicRoutes = routes
  .filter((r) => r.includes(":"))
  .map((r) => new RegExp(`^${r.replace(/:[A-Za-z0-9_]+/g, "[^/]+")}$`));

// Rotas pré-renderizadas (SSG) também são válidas mesmo quando resolvidas
// por rotas dinâmicas/agrupadas que o regex do App.tsx não captura.
const prerendered = new Set<string>();
try {
  const manifestPath = path.resolve(process.cwd(), ".seo-routes.json");
  if (fs.existsSync(manifestPath)) {
    for (const p of JSON.parse(fs.readFileSync(manifestPath, "utf8")) as string[]) {
      prerendered.add(p);
    }
  }
} catch {
  /* manifesto opcional */
}

const isValidPath = (p: string) =>
  staticRoutes.has(p) || prerendered.has(p) || dynamicRoutes.some((re) => re.test(p));

const PRIORITY = [
  "sitemap-blog.xml",
  "sitemap-services.xml",
  "sitemap-locations.xml",
  "sitemap-neighborhoods.xml",
  "sitemap-servicos-cidade.xml",
  "sitemap-eletronicos.xml",
  "sitemap-construcao.xml",
  "sitemap-hidraulica.xml",
  "sitemap-interfones.xml",
  "sitemap-tecnicos.xml",
  "sitemap-tecnicos-bairros.xml",
  "sitemap-marcas-silos.xml",
  "sitemap-facilities.xml",
  "sitemap-premium.xml",
  "sitemap-capitais.xml",
  // catch-all por último: só fica com o que nenhum sitemap temático cobre
  "sitemap-auto.xml",
];

const onDisk = fs
  .readdirSync(ROOT)
  .filter((f) => /^sitemap.*\.xml$/.test(f) && f !== "sitemap-index.xml" && f !== "sitemap.xml");
const ordered = [
  ...PRIORITY.filter((f) => onDisk.includes(f)),
  ...onDisk.filter((f) => !PRIORITY.includes(f)),
];

const seen = new Set<string>();
let removedInvalid = 0;
let removedDuplicate = 0;
const kept: string[] = [];

for (const file of ordered) {
  const full = path.join(ROOT, file);
  const xml = fs.readFileSync(full, "utf8");
  const blocks = Array.from(xml.matchAll(/<url>[\s\S]*?<\/url>/g)).map((m) => m[0]);
  if (blocks.length === 0) continue;

  const out: string[] = [];
  for (const block of blocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (!loc) continue;
    const p = loc.replace(/^https?:\/\/(www\.)?[^/]+/i, "") || "/";
    if (p.includes("#") || !isValidPath(p)) {
      removedInvalid++;
      continue;
    }
    const canonical = `${SITE}${p}`;
    if (seen.has(canonical)) {
      removedDuplicate++;
      continue;
    }
    seen.add(canonical);
    out.push(block.replace(/<loc>[^<]+<\/loc>/, `<loc>${canonical}</loc>`));
  }

  if (out.length === 0) {
    fs.rmSync(full);
    continue;
  }
  kept.push(file);
  fs.writeFileSync(
    full,
    [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
      ...out,
      `</urlset>`,
      ``,
    ].join("\n"),
  );
}

const indexXml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...kept.map((f) => `  <sitemap><loc>${SITE}/${f}</loc><lastmod>${TODAY}</lastmod></sitemap>`),
  `</sitemapindex>`,
  ``,
].join("\n");

fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), indexXml);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), indexXml);

console.log(
  `sitemaps normalizados: ${kept.length} arquivos, ${seen.size} URLs unicas ` +
    `(removidas ${removedInvalid} invalidas, ${removedDuplicate} duplicadas)`,
);
