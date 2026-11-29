#!/usr/bin/env tsx
/**
 * Valida o output das rotas críticas.
 *
 * TanStack Start/Nitro:
 *  - exige .output/server/index.mjs;
 *  - exige assets públicos essenciais;
 *  - confirma que cada rota crítica é coberta pelo manifesto de rotas.
 *
 * Layout legado:
 *  - mantém a validação de HTML estático em dist/.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const NITRO_SERVER = path.resolve(".output/server/index.mjs");
const NITRO_PUBLIC = path.resolve(".output/public");
const ROUTE_MANIFEST = path.resolve("scripts/.generated/route-manifest.txt");

const CRITICAL: string[] = [
  "/",
  "/servicos",
  "/locais",
  "/precos",
  "/hub-prestadores",
  "/blog",
  "/contato",
  "/curitiba",
  "/sao-jose-dos-pinhais",
  "/pinhais",
  "/colombo",
  "/araucaria",
  "/campo-largo",
  "/tecnicos",
  "/eletronicos",
  "/construcao",
  "/eletrica",
  "/hidraulica",
  "/pintura",
  "/marido-de-aluguel",
  "/informatica",
  "/cftv",
  "/montagem-moveis",
  "/local/eletricista-batel-curitiba",
  "/local/encanador-centro-curitiba",
  "/capital/sao-paulo",
];

type Issue = { route: string; level: "error" | "warn"; msg: string };
const issues: Issue[] = [];

const escapeRegex = (value: string) =>
  value.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");

function routePatternMatches(pattern: string, route: string): boolean {
  if (pattern === "/") return route === "/";
  const body = pattern
    .split("/")
    .filter(Boolean)
    .map((segment) => {
      if (segment === "*") return ".*";
      if (segment.startsWith(":")) return "[^/]+";
      return escapeRegex(segment);
    })
    .join("/");
  return new RegExp("^/" + body + "/?$").test(route);
}

async function validateNitro() {
  try {
    await fs.access(NITRO_SERVER);
  } catch {
    console.error("✗ .output/server/index.mjs não encontrado.");
    process.exit(1);
  }

  for (const asset of ["robots.txt", "sitemap-index.xml"]) {
    try {
      await fs.access(path.join(NITRO_PUBLIC, asset));
    } catch {
      issues.push({ route: "/", level: "error", msg: "asset público ausente: " + asset });
    }
  }

  let patterns: string[] = [];
  try {
    const manifest = await fs.readFile(ROUTE_MANIFEST, "utf8");
    patterns = [...manifest.matchAll(/path="([^"]+)"/g)].map((m) => m[1]);
  } catch {
    issues.push({ route: "/", level: "error", msg: "route-manifest.txt ausente; prebuild não concluiu" });
  }

  for (const route of CRITICAL) {
    if (!patterns.some((pattern) => routePatternMatches(pattern, route))) {
      issues.push({ route, level: "error", msg: "rota não coberta pelo manifesto TanStack" });
    }
  }

  const errors = issues.filter((i) => i.level === "error");
  console.log("\n[ssr-validate] Nitro detectado · " + CRITICAL.length + " rotas críticas verificadas");
  console.log("  " + errors.length + " erro(s)\n");
  for (const i of issues) console.log("  ✗ " + i.route + ": " + i.msg);
  if (errors.length === 0) {
    console.log("✓ bundle SSR, manifesto de rotas e assets públicos essenciais estão íntegros");
  }
  process.exit(errors.length > 0 ? 1 : 0);
}

async function checkLegacyRoute(route: string) {
  const file =
    route === "/"
      ? path.join(DIST, "index.html")
      : path.join(DIST, route.replace(/^\//, ""), "index.html");
  try {
    const html = await fs.readFile(file, "utf8");
    if (!/<title>[^<]{8,}<\/title>/i.test(html))
      issues.push({ route, level: "error", msg: "missing/short <title>" });
    if (!/<meta\s+name=["']description["']\s+content=["'][^"']{30,}/i.test(html))
      issues.push({ route, level: "error", msg: "missing/short meta description" });
    if (!/<link\s+rel=["']canonical["']/i.test(html))
      issues.push({ route, level: "error", msg: "missing canonical" });
    if (!/<script\s+type=["']application\/ld\+json["']>/i.test(html))
      issues.push({ route, level: "error", msg: "missing JSON-LD" });
    if (html.length < 2000)
      issues.push({ route, level: "warn", msg: "html < 2KB (" + html.length + "b)" });
  } catch {
    issues.push({ route, level: "error", msg: "static file NOT FOUND (route not prerendered)" });
  }
}

(async () => {
  try {
    await fs.access(NITRO_SERVER);
    await validateNitro();
    return;
  } catch {
    // segue para layout legado
  }

  try {
    await fs.access(DIST);
  } catch {
    console.error("✗ Nenhum output encontrado (.output/ ou dist/). Rode bun run build antes.");
    process.exit(1);
  }

  await Promise.all(CRITICAL.map(checkLegacyRoute));
  const errors = issues.filter((i) => i.level === "error");
  const warns = issues.filter((i) => i.level === "warn");

  console.log("\n[ssg-validate] " + CRITICAL.length + " rotas críticas verificadas");
  console.log("  " + errors.length + " erro(s), " + warns.length + " aviso(s)\n");
  for (const i of issues) {
    const tag = i.level === "error" ? "✗" : "!";
    console.log("  " + tag + " " + i.route + ": " + i.msg);
  }
  if (errors.length === 0) console.log("✓ todas as rotas críticas estão estáticas e com SEO completo");
  process.exit(errors.length > 0 ? 1 : 0);
})();
