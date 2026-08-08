// Automated sitemap generator. Runs on prebuild.
// Reads PRERENDER_ROUTES + neighborhood/service/city datasets and emits
// public/sitemap-auto.xml with every canonical route. Idempotent.
import fs from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";
import { BAIRRO_SERVICOS } from "../src/data/bairroServicos";
import { ARTICLES } from "../src/data/blogArticles";

const SITE = "https://www.mestredosservicos.com.br";
const ROOT = path.resolve(process.cwd(), "public");

/**
 * `lastmod` só é emitido quando existe data real e específica da página
 * (artigos com `updatedAt`/`publishedAt` declarados). Data de build não é
 * sinal de alteração de conteúdo e por isso não é usada.
 */
const ARTICLE_LASTMOD = new Map<string, string>();
for (const a of ARTICLES) {
  const real = a.updatedAt || a.publishedAt;
  if (real) ARTICLE_LASTMOD.set(`/blog/${a.slug}`, real);
}

const paths = new Set<string>();
for (const r of PRERENDER_ROUTES) if (r.path && !r.path.includes(":") && !r.path.includes("*")) paths.add(r.path);
for (const b of BAIRRO_SERVICOS) if (b?.slug) paths.add(`/local/${b.slug}`);

const highPrio = /-(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara)$/;
const urls = [...paths].sort().map((p) => {
  const prio = p === "/" ? "1.0" : highPrio.test(p) ? "0.9" : p.startsWith("/blog") ? "0.7" : "0.6";
  const chg = p.startsWith("/blog") ? "monthly" : "weekly";
  const lastmod = ARTICLE_LASTMOD.get(p);
  const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
  return `  <url>\n    <loc>${SITE}${p}</loc>${lastmodTag}\n    <changefreq>${chg}</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
}).join("\n");

fs.writeFileSync(
  path.join(ROOT, "sitemap-auto.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// Keep sitemap-index.xml in sync (add sitemap-auto entry, refresh lastmod).
const indexPath = path.join(ROOT, "sitemap-index.xml");
const existing = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : "";
const knownNames = new Set<string>();
for (const m of existing.matchAll(/<loc>[^<]*\/([\w-]+\.xml)<\/loc>/g)) knownNames.add(m[1]);
knownNames.add("sitemap-auto.xml");
const entries = [...knownNames].sort().map(
  (name) => `  <sitemap><loc>${SITE}/${name}</loc></sitemap>`,
).join("\n");
fs.writeFileSync(
  indexPath,
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`,
);

// Ensure robots.txt advertises sitemap-auto.xml.
const robotsPath = path.join(ROOT, "robots.txt");
if (fs.existsSync(robotsPath)) {
  let robots = fs.readFileSync(robotsPath, "utf8");
  if (!robots.includes("sitemap-auto.xml")) {
    robots = robots.replace(
      /(Sitemap: [^\n]*sitemap-index\.xml\n)/,
      `$1Sitemap: ${SITE}/sitemap-auto.xml\n`,
    );
    fs.writeFileSync(robotsPath, robots);
  }
}

console.log(`sitemap-auto.xml written (${paths.size} urls)`);