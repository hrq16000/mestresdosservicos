/**
 * Sitemap de imagens (Google Images) — roda DEPOIS do build, lendo dist/
 * para resolver os nomes com hash dos assets e garantir que cada URL existe.
 */
import { existsSync, readdirSync, writeFileSync, readFileSync } from "fs";
import { resolve } from "path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";
import { IMAGE_CREDITS } from "../src/data/imageCredits";

const SITE = "https://www.mestredosservicos.com.br";
const DIST = resolve("dist");
if (!existsSync(DIST)) {
  console.error("❌ dist/ não encontrado — rode depois do build.");
  process.exit(1);
}

const assetFiles = readdirSync(resolve(DIST, "assets"));
const resolved = IMAGE_CREDITS.map((c) => {
  const base = c.file.replace(/\.[a-z]+$/i, "");
  const hashed = assetFiles.find((f) => f.startsWith(`${base}-`) && /\.(jpe?g|png|webp|avif)$/i.test(f));
  return hashed ? { ...c, url: `${SITE}/assets/${hashed}` } : null;
}).filter(Boolean) as (typeof IMAGE_CREDITS[number] & { url: string })[];

if (resolved.length === 0) {
  console.error("❌ Nenhuma imagem local encontrada em dist/assets.");
  process.exit(1);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const localRoutes = PRERENDER_ROUTES.filter((r) =>
  /^\/(bairro|local|tecnicos|cidade|capital)\//.test(r.path) || r.path === "/",
);

const urls = localRoutes.map((r) => {
  const imgs = resolved
    .map(
      (i) => `    <image:image>
      <image:loc>${i.url}</image:loc>
      <image:title>${esc(`${i.file.replace(/\.[a-z]+$/i, "")} — ${r.title ?? ""}`.slice(0, 120))}</image:title>
      <image:license>${esc(i.licenseUrl)}</image:license>
    </image:image>`,
    )
    .join("\n");
  return `  <url>\n    <loc>${SITE}${r.path}</loc>\n${imgs}\n  </url>`;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;

writeFileSync(resolve(DIST, "sitemap-images.xml"), xml);
writeFileSync(resolve("public/sitemap-images.xml"), xml);

// Garante o registro no índice de sitemaps
const idxPath = resolve("public/sitemap-index.xml");
let idx = readFileSync(idxPath, "utf8");
if (!idx.includes("sitemap-images.xml")) {
  idx = idx.replace("</sitemapindex>", `  <sitemap><loc>${SITE}/sitemap-images.xml</loc></sitemap>\n</sitemapindex>`);
  writeFileSync(idxPath, idx);
  writeFileSync(resolve(DIST, "sitemap-index.xml"), idx);
}
console.log(`✅ sitemap-images.xml — ${localRoutes.length} rotas × ${resolved.length} imagens licenciadas.`);
