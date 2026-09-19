#!/usr/bin/env node
/**
 * Health check pós-build.
 * Suporta TanStack Start/Nitro (.output/public + .output/server)
 * e o layout legado (dist/client + dist/server).
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, cpSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const MODERN_ROOT = resolve(process.cwd(), ".output");
const LEGACY_ROOT = resolve(process.cwd(), "dist");
const ROOT = existsSync(MODERN_ROOT) ? MODERN_ROOT : LEGACY_ROOT;
const BUILD_DIR = ROOT === MODERN_ROOT ? ".output" : "dist";
const BACKUP_ROOT = resolve(process.cwd(), ".lovable/last-good-build");
const MANIFEST_PATH = resolve(process.cwd(), ".lovable/last-good-build.json");
const errors = [];
const warns = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warns.push(msg);

if (!existsSync(ROOT)) fail(`${BUILD_DIR}/ não existe — build não rodou`);

const CLIENT_ROOT = BUILD_DIR === ".output" ? join(ROOT, "public") : join(ROOT, "client");
const SERVER_ROOT = join(ROOT, "server");

if (!existsSync(CLIENT_ROOT)) fail(`${BUILD_DIR === ".output" ? ".output/public" : "dist/client"} ausente — build cliente não rodou`);
if (!existsSync(SERVER_ROOT)) fail(`${BUILD_DIR === ".output" ? ".output/server" : "dist/server"} ausente — build SSR não rodou`);

const collectFiles = (dir, predicate, out = []) => {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) collectFiles(p, predicate, out);
    else if (predicate(p)) out.push(p);
  }
  return out;
};

const jsFiles = collectFiles(CLIENT_ROOT, (p) => p.endsWith(".js"));
if (jsFiles.length === 0) {
  fail(`nenhum bundle JS encontrado em ${BUILD_DIR === ".output" ? ".output/public" : "dist/client"}`);
} else {
  for (const full of jsFiles) {
    const sz = statSync(full).size;
    const rel = full.replace(process.cwd() + "/", "");
    if (sz === 0) fail(`bundle vazio: ${rel}`);
    if (sz < 200) warn(`bundle muito pequeno: ${rel} (${sz} bytes)`);
  }
}

const serverHasEntry =
  existsSync(SERVER_ROOT) &&
  (existsSync(join(SERVER_ROOT, "index.mjs")) ||
    existsSync(join(SERVER_ROOT, "wrangler.json")) ||
    readdirSync(SERVER_ROOT).some((f) => f.endsWith(".mjs") || f.endsWith(".js")));
if (!serverHasEntry) fail(`${BUILD_DIR}/server sem entry de servidor (index.mjs / wrangler.json / *.mjs)`);

for (const sm of ["sitemap-index.xml", "robots.txt"]) {
  if (!existsSync(join(CLIENT_ROOT, sm))) warn(`${sm} ausente em ${CLIENT_ROOT.replace(process.cwd() + "/", "")}/`);
}

if (warns.length) {
  console.warn("⚠️  Avisos health-check:");
  warns.forEach((w) => console.warn("  - " + w));
}

if (errors.length) {
  console.error("❌ Health-check FALHOU:");
  errors.forEach((e) => console.error("  - " + e));

  if (existsSync(BACKUP_ROOT) && existsSync(MANIFEST_PATH)) {
    try {
      const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
      const rollbackDir = manifest.buildDir === ".output" ? ".output" : "dist";
      const rollbackTarget = resolve(process.cwd(), rollbackDir);
      console.error(`↩️  Restaurando última build estável em ${rollbackDir}/…`);
      rmSync(rollbackTarget, { recursive: true, force: true });
      cpSync(BACKUP_ROOT, rollbackTarget, { recursive: true });
      console.error(`✅ Rollback aplicado para release ${manifest.release} (${manifest.timestamp}). Publicação bloqueada.`);
    } catch (e) {
      console.error("⚠️  Rollback automático falhou: " + (e?.message || e));
      console.error("    Restaure manualmente com: node scripts/rollback.mjs");
    }
  } else {
    console.error("ℹ️  Nenhuma build estável anterior gravada — rollback automático indisponível.");
  }
  process.exit(1);
}

console.log(`✅ Health-check OK — ${BUILD_DIR}/ apta para deploy`);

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
    JSON.stringify({ release, timestamp: new Date().toISOString(), buildDir: BUILD_DIR }, null, 2),
  );
  console.log(`💾 Snapshot da build salvo (${BUILD_DIR}) para rollback`);
} catch (e) {
  console.warn("⚠️  Não foi possível salvar snapshot da última build: " + (e?.message || e));
}
