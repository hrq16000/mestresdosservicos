#!/usr/bin/env tsx
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { PRERENDER_ROUTES, SITE, DEFAULT_OG } from "../src/seo/routesManifest";

const DIST = path.resolve("dist");
const EXPECTED_OG = `${SITE}/og-image.jpg`;
const issues: string[] = [];

const routeTypes = [
  "/",
  "/informatica",
  "/assistencia-tecnica",
  "/montagem-moveis-batel-curitiba",
  "/local/informatica-centro-curitiba",
  "/conserto-tv-tcl-roku",
  "/tecnicos",
  "/construcao",
  "/blog",
];

function htmlPath(route: string) {
  return route === "/" ? path.join(DIST, "index.html") : path.join(DIST, route.slice(1), "index.html");
}

function contentFor(html: string, selector: string) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`<meta\\s+[^>]*(?:property|name)=["']${escaped}["'][^>]*content=["']([^"']+)["'][^>]*>`, "i");
  return html.match(re)?.[1];
}

async function assertAsset(file: string, width: number, height: number) {
  const p = path.resolve("public", file);
  const meta = await sharp(p).metadata();
  if (meta.width !== width || meta.height !== height) {
    issues.push(`${file}: esperado ${width}x${height}, encontrado ${meta.width}x${meta.height}`);
  }
}

await assertAsset("og-image.jpg", 1200, 630);
await assertAsset("logo.jpg", 1024, 1024);
await assertAsset("favicon-32.png", 32, 32);
await assertAsset("favicon-16.png", 16, 16);
await assertAsset("apple-touch-icon.png", 180, 180);

if (SITE !== "https://www.mestredosservicos.com.br" || DEFAULT_OG !== EXPECTED_OG) {
  issues.push(`SITE/DEFAULT_OG divergente: ${SITE} / ${DEFAULT_OG}`);
}

if (await fs.stat(DIST).then(() => true).catch(() => false)) {
  for (const route of routeTypes) {
    const file = htmlPath(route);
    const html = await fs.readFile(file, "utf8").catch(() => "");
    if (!html) {
      issues.push(`${route}: HTML pré-renderizado ausente em ${file}`);
      continue;
    }
    for (const tag of ["og:image", "og:image:url", "og:image:secure_url", "twitter:image"]) {
      const value = contentFor(html, tag);
      if (value !== EXPECTED_OG) issues.push(`${route}: ${tag} = ${value || "ausente"}`);
    }
    if (!html.includes(`rel="icon"`) || !html.includes("/favicon-32.png") || !html.includes("/apple-touch-icon.png")) {
      issues.push(`${route}: favicon/apple-touch não encontrados no HTML`);
    }
  }
} else {
  const missingManifest = PRERENDER_ROUTES.filter((r) => r.ogImage && r.ogImage !== EXPECTED_OG);
  if (missingManifest.length) {
    console.warn(`Aviso: ${missingManifest.length} rotas têm ogImage dedicado no manifesto, mas o prerender força ${EXPECTED_OG}.`);
  }
}

if (issues.length) {
  console.error("\nFalhas em previews sociais:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`Previews sociais OK: og/twitter usam ${EXPECTED_OG}; favicon/logo conferidos.`);