#!/usr/bin/env tsx
/**
 * Valida que as rotas críticas foram emitidas como HTML estático
 * pelo plugin vite-plugin-seo-prerender (SSG real).
 *
 * Checa:
 *  - existência de dist/<rota>/index.html
 *  - presença de <title>, <meta description>, <link canonical> e ao menos 1 JSON-LD
 *
 * Saída: exit code 1 se qualquer rota crítica estiver faltando ou incompleta.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");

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

async function checkRoute(route: string) {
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
    // Conteúdo (heurística): app shell deve ter pelo menos 2KB de HTML.
    if (html.length < 2000)
      issues.push({ route, level: "warn", msg: `html < 2KB (${html.length}b)` });
  } catch {
    issues.push({ route, level: "error", msg: "static file NOT FOUND (route not prerendered)" });
  }
}

(async () => {
  // Garante que dist existe
  try {
    await fs.access(DIST);
  } catch {
    console.error("✗ dist/ não encontrado. Rode `bun run build` antes.");
    process.exit(1);
  }
  await Promise.all(CRITICAL.map(checkRoute));

  const errors = issues.filter((i) => i.level === "error");
  const warns = issues.filter((i) => i.level === "warn");

  console.log(`\n[ssg-validate] ${CRITICAL.length} rotas críticas verificadas`);
  console.log(`  ${errors.length} erro(s), ${warns.length} aviso(s)\n`);
  for (const i of issues) {
    const tag = i.level === "error" ? "✗" : "!";
    console.log(`  ${tag} ${i.route}: ${i.msg}`);
  }
  if (errors.length === 0) console.log("✓ todas as rotas críticas estão estáticas e com SEO completo");
  process.exit(errors.length > 0 ? 1 : 0);
})();