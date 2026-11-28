/**
 * Relatório de imagens — roda DEPOIS do build, lendo dist/ para resolver hashes.
 * As URLs de páginas permanecem apenas nos sitemaps canônicos; isto evita
 * duplicidade entre sitemap-images.xml e os sitemaps de localidades.
 */
import { existsSync, readdirSync, writeFileSync, rmSync, mkdirSync } from "fs";
import { resolve } from "path";
import { buildOutput } from "./build-output.mjs";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";
import { IMAGE_CREDITS } from "../src/data/imageCredits";

const SITE = "https://www.mestredosservicos.com.br";
// Use the actual publishable static directory from Nitro or the legacy build.
const layout = buildOutput();
const DIST = layout.outputPath === "dist" && !existsSync(layout.client) ? layout.root : layout.client;
if (!existsSync(DIST)) {
  console.error("❌ Diretório de saída não encontrado — rode depois do build.");
  process.exit(1);
}

const assetFiles = readdirSync(resolve(DIST, "assets"));
const resolved = IMAGE_CREDITS.map((c) => {
  const base = c.file.replace(/\.[a-z]+$/i, "");
  const hashed = assetFiles.find((f) => f.startsWith(`${base}-`) && /\.(jpe?g|png|webp|avif)$/i.test(f));
  return hashed ? { ...c, url: `${SITE}/assets/${hashed}` } : null;
}).filter(Boolean) as (typeof IMAGE_CREDITS[number] & { url: string })[];

if (resolved.length === 0) {
  console.error("❌ Nenhuma imagem local encontrada nos assets do build.");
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
