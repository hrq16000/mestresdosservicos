/**
 * Relatório de imagens — roda DEPOIS do build, lendo o output público para resolver hashes.
 * As URLs de páginas permanecem apenas nos sitemaps canônicos; isto evita
 * duplicidade entre sitemap-images.xml e os sitemaps de localidades.
 */
import { existsSync, readdirSync, writeFileSync, rmSync, mkdirSync } from "fs";
import { resolve } from "path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";
import { IMAGE_CREDITS } from "../src/data/imageCredits";

const SITE = "https://www.mestredosservicos.com.br";
// TanStack Start/Nitro atual: assets públicos vivem em .output/public.
const DIST = existsSync(resolve(".output/public"))
  ? resolve(".output/public")
  : existsSync(resolve("dist/client"))
    ? resolve("dist/client")
    : resolve("dist");
if (!existsSync(DIST)) {
  console.error("❌ output público não encontrado (.output/public, dist/client ou dist).");
  process.exit(1);
}

const assetsDir = resolve(DIST, "assets");
if (!existsSync(assetsDir)) {
  console.error(`❌ assets não encontrados em ${assetsDir}.`);
  process.exit(1);
}
const assetFiles = readdirSync(assetsDir);
const resolved = IMAGE_CREDITS.map((c) => {
  const base = c.file.replace(/\.[a-z]+$/i, "");
  const hashed = assetFiles.find((f) => f.startsWith(`${base}-`) && /\.(jpe?g|png|webp|avif)$/i.test(f));
  return hashed ? { ...c, url: `${SITE}/assets/${hashed}` } : null;
}).filter(Boolean) as (typeof IMAGE_CREDITS[number] & { url: string })[];

if (resolved.length === 0) {
  console.error(`❌ Nenhuma imagem local encontrada em ${assetsDir}.`);
  process.exit(1);
}

const localRoutes = PRERENDER_ROUTES.filter((r) =>
  /^\/(bairro|local|tecnicos|cidade|capital)\//.test(r.path) || r.path === "/",
);

for (const target of [resolve(DIST, "sitemap-images.xml"), resolve("public/sitemap-images.xml")]) {
  if (existsSync(target)) rmSync(target);
}

const reportDir = resolve(DIST, "relatorios");
mkdirSync(reportDir, { recursive: true });
writeFileSync(resolve(reportDir, "imagens-indexaveis.json"), JSON.stringify({
  generatedAt: new Date().toISOString(),
  routesCovered: localRoutes.length,
  licensedImages: resolved.map((image) => ({ url: image.url, license: image.licenseUrl })),
}, null, 2));
console.log(`✅ imagens indexáveis — ${localRoutes.length} rotas e ${resolved.length} imagens licenciadas, sem sitemap duplicado.`);
