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
import { buildOutput } from "./build-output.mjs";

const layout = buildOutput();
const ROOT = layout.root;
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

if (!existsSync(ROOT)) fail(`${layout.outputPath}/ não existe — build não rodou`);

// Nitro: .output/public + .output/server. Legacy: dist/client + dist/server.
const CLIENT_ROOT = layout.client;
const SERVER_ROOT = layout.server;

if (!existsSync(CLIENT_ROOT)) fail(`${CLIENT_ROOT} ausente — build cliente não rodou`);
if (!existsSync(SERVER_ROOT)) fail(`${SERVER_ROOT} ausente — build SSR não rodou`);

// Sanity: bundles do cliente
const assetsDir = join(CLIENT_ROOT, "assets");
if (!existsSync(assetsDir)) {
  fail(`${assetsDir} ausente`);
} else {
  const jsFiles = readdirSync(assetsDir).filter((f) => f.endsWith(".js"));
  if (jsFiles.length === 0) fail(`nenhum JS em ${assetsDir}`);

  for (const f of jsFiles) {
    const full = join(assetsDir, f);
    const sz = statSync(full).size;
    if (sz === 0) fail(`bundle vazio: client/assets/${f}`);
    if (sz < 200) warn(`bundle muito pequeno: client/assets/${f} (${sz} bytes)`);
  }
}

// Sanity: entry do servidor (nitro/cloudflare)
const serverHasEntry = existsSync(SERVER_ROOT) && (
  existsSync(join(SERVER_ROOT, "wrangler.json")) ||
  readdirSync(SERVER_ROOT).some((f) => f.endsWith(".mjs") || f.endsWith(".js"))
);
if (!serverHasEntry) fail(`${SERVER_ROOT} sem entry de servidor (wrangler.json / *.mjs)`);

// Sitemap básico (assets públicos ficam em dist/client)
for (const sm of ["sitemap-index.xml", "robots.txt"]) {
  if (!existsSync(join(CLIENT_ROOT, sm))) warn(`${sm} ausente em ${CLIENT_ROOT}/`);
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
      const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
      if ((manifest.outputPath ?? "dist") !== layout.outputPath) {
        throw new Error("snapshot de outro layout — não sobrescrever a build atual");
      }
      console.error("↩️  Restaurando última build estável a partir de .lovable/last-good-build…");
      rmSync(ROOT, { recursive: true, force: true });
      cpSync(BACKUP_ROOT, ROOT, { recursive: true });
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
    JSON.stringify({ release, timestamp: new Date().toISOString(), outputPath: layout.outputPath }, null, 2),
  );
  console.log("💾 Snapshot da build salvo em .lovable/last-good-build (rollback disponível)");
} catch (e) {
  console.warn("⚠️  Não foi possível salvar snapshot da última build: " + (e?.message || e));
}