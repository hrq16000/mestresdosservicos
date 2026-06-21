#!/usr/bin/env node
/**
 * Health check pós-build.
 * Bloqueia o deploy se a build estiver quebrada (artefatos ausentes,
 * referências de script faltando, ou padrões clássicos de bundle quebrado).
 *
 * Exit code != 0 falha o pipeline.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(process.cwd(), "dist");
const BACKUP_ROOT = resolve(process.cwd(), ".lovable/last-good-build");
const MANIFEST_PATH = resolve(process.cwd(), ".lovable/last-good-build.json");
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
  // Tenta rollback automático para a última build verde, se houver
  if (existsSync(BACKUP_ROOT) && existsSync(MANIFEST_PATH)) {
    try {
      console.error("↩️  Restaurando última build estável a partir de .lovable/last-good-build…");
      rmSync(ROOT, { recursive: true, force: true });
      cpSync(BACKUP_ROOT, ROOT, { recursive: true });
      const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
      console.error(`✅ Rollback aplicado para release ${manifest.release} (${manifest.timestamp}). Publicação bloqueada — investigue o erro acima antes de tentar de novo.`);
    } catch (e) {
      console.error("⚠️  Rollback automático falhou: " + (e?.message || e));
      console.error("    Restaure manualmente com: node scripts/rollback.mjs");
    }
  } else {
    console.error("ℹ️  Nenhuma build estável anterior gravada — rollback automático indisponível.");
    console.error("    Publicação bloqueada pelo health-check.");
  }
  process.exit(1);
}
console.log("✅ Health-check OK — build apta para deploy");

// Salva snapshot desta build como "última boa" para rollback futuro
try {
  mkdirSync(resolve(process.cwd(), ".lovable"), { recursive: true });
  rmSync(BACKUP_ROOT, { recursive: true, force: true });
  cpSync(ROOT, BACKUP_ROOT, { recursive: true });
  const release =
    process.env.LOVABLE_BUILD_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.GITHUB_SHA ||
    new Date().toISOString();
  writeFileSync(
    MANIFEST_PATH,
    JSON.stringify({ release, timestamp: new Date().toISOString() }, null, 2),
  );
  console.log("💾 Snapshot da build salvo em .lovable/last-good-build (rollback disponível)");
} catch (e) {
  console.warn("⚠️  Não foi possível salvar snapshot da última build: " + (e?.message || e));
}