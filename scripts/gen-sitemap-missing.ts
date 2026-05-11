import fs from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

const SITE = "https://mestredosservicos.com.br";
const ROOT = path.resolve(process.cwd(), "public");
const TODAY = new Date().toISOString().slice(0, 10);

const sitemaps = [
  "sitemap.xml","sitemap-locations.xml","sitemap-neighborhoods.xml","sitemap-services.xml",
  "sitemap-tecnicos.xml","sitemap-blog.xml","sitemap-construcao.xml","sitemap-eletronicos.xml","sitemap-premium.xml",
];
const present = new Set<string>();
for (const f of sitemaps) {
  const xml = fs.readFileSync(path.join(ROOT, f), "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) present.add(m[1].trim().replace(SITE, "") || "/");
}
const missing = PRERENDER_ROUTES.map(r => r.path).filter(p => !present.has(p));
console.log("Missing:", missing.length);

const urls = missing.map(p => {
  const isHigh = /\/(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara)$/.test(p);
  const prio = isHigh ? "0.8" : "0.6";
  return `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
}).join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap-servicos-cidade.xml"), xml);
console.log("Wrote public/sitemap-servicos-cidade.xml");
