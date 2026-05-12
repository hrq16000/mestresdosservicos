/**
 * Gera sitemap-marcas-silos.xml com:
 * - /marca/<slug> (todas as combinações brand×cidade do catálogo)
 * - /interfonia, /interfonia-<cidade>
 * - /alarmes, /alarmes-<cidade>
 */
import { writeFileSync } from "fs";
import { resolve } from "path";
import { BRAND_CITY_CATALOG } from "../src/data/brandCityCatalog";
import { SILO_CITIES, SILOS } from "../src/data/silosLocais";

const BASE = "https://www.mestredosservicos.com.br";
const today = new Date().toISOString().slice(0, 10);

const urls: { loc: string; priority: string }[] = [];
BRAND_CITY_CATALOG.forEach((e) => urls.push({ loc: `${BASE}/marca/${e.slug}`, priority: "0.7" }));
Object.values(SILOS).forEach((s) => {
  urls.push({ loc: `${BASE}/${s.slug}`, priority: "0.8" });
  SILO_CITIES.forEach((c) => urls.push({ loc: `${BASE}/${s.slug}-${c.citySlug}`, priority: "0.75" }));
});

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(resolve("public/sitemap-marcas-silos.xml"), xml);
console.log(`sitemap-marcas-silos.xml escrito (${urls.length} URLs)`);
