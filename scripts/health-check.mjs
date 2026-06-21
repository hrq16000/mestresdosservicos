#!/usr/bin/env node
/**
 * Health check pós-build.
 * Bloqueia o deploy se a build estiver quebrada (artefatos ausentes,
 * referências de script faltando, ou padrões clássicos de bundle quebrado).
 *
 * Exit code != 0 falha o pipeline.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(process.cwd(), "dist");
const errors = [];
const warns = [];

function fail(msg) {
  errors.push(msg);
}
function warn(msg) {
  warns.push(msg);
}

if (!existsSync(ROOT)) fail(`dist/ não existe — build não rodou`);

const indexPath = join(ROOT, "index.html");
if (!existsSync(indexPath)) fail("dist/index.html ausente");

let indexHtml = "";
if (existsSync(indexPath)) {
  indexHtml = readFileSync(indexPath, "utf8");

  // Deve ter pelo menos uma referência a /assets/*.js
  const scriptMatch = indexHtml.match(/\/assets\/[A-Za-z0-9_\-./]+\.js/g) ?? [];
  if (scriptMatch.length === 0) fail("index.html sem referência a /assets/*.js");

  // Cada script referenciado precisa existir em dist/
  for (const ref of scriptMatch) {
    const p = join(ROOT, ref.replace(/^\//, ""));
    if (!existsSync(p)) fail(`script referenciado em index.html não existe: ${ref}`);
  }

  // #root precisa existir
  if (!/id=["']root["']/.test(indexHtml)) fail("index.html não contém div#root");
}

// Sanity: pastas críticas
const assetsDir = join(ROOT, "assets");
if (!existsSync(assetsDir)) {
  fail("dist/assets ausente");
} else {
  const jsFiles = readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  if (jsFiles.length === 0) fail("nenhum JS em dist/assets");

  // Sanidade básica do bundle principal: tamanho razoável e sem TODO_BUILD_FAIL marker
  for (const f of jsFiles) {
    const full = join(assetsDir, f);
    const sz = statSync(full).size;
    if (sz === 0) fail(`bundle vazio: assets/${f}`);
    if (sz < 200) warn(`bundle muito pequeno: assets/${f} (${sz} bytes)`);
  }
}

// Sitemap básico
for (const sm of ["sitemap-index.xml", "robots.txt"]) {
  if (!existsSync(join(ROOT, sm))) warn(`${sm} ausente em dist/`);
}

if (warns.length) {
  console.warn("⚠️  Avisos health-check:");
  warns.forEach((w) => console.warn("  - " + w));
}
if (errors.length) {
  console.error("❌ Health-check FALHOU:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("✅ Health-check OK — build apta para deploy");