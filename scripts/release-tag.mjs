#!/usr/bin/env node
/**
 * Versionamento de build para rollback seguro.
 *
 * - `node scripts/release-tag.mjs`         → grava a build atual como release
 *   versionada em .lovable/releases/<tag>/ e atualiza .lovable/releases.json
 * - `node scripts/release-tag.mjs --list`  → lista as releases disponíveis
 *
 * O rollback (scripts/rollback.mjs) usa esse histórico: `bun run rollback`
 * restaura a última release estável; `bun run rollback -- --tag <tag>`
 * restaura uma release específica.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, rmSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";
import { buildOutput } from "./build-output.mjs";

const ROOT = process.cwd();
const layout = buildOutput(ROOT);
const DIST = layout.root;
const RELEASES_DIR = resolve(ROOT, ".lovable/releases");
const INDEX = resolve(ROOT, ".lovable/releases.json");
const MAX_RELEASES = 5;

const readIndex = () => (existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : { releases: [] });

if (process.argv.includes("--list")) {
  const idx = readIndex();
  if (!idx.releases.length) console.log("Nenhuma release registrada.");
  idx.releases.forEach((r, i) => console.log(`${i === 0 ? "→" : " "} ${r.tag}  ${r.timestamp}  ${r.commit ?? ""}`));
  process.exit(0);
}

if (!existsSync(DIST)) {
  console.error("❌ Diretório de build não encontrado. Rode `bun run build` antes de versionar.");
  process.exit(1);
}

let commit = "local";
try {
  commit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch { /* fora de um repo git */ }

const timestamp = new Date().toISOString();
const tag = `r-${timestamp.replace(/[-:]/g, "").slice(0, 15)}-${commit}`;
const target = resolve(RELEASES_DIR, tag);

mkdirSync(RELEASES_DIR, { recursive: true });
cpSync(DIST, target, { recursive: true });

const idx = readIndex();
idx.releases.unshift({ tag, timestamp, commit, outputPath: layout.outputPath });
// poda releases antigas
for (const old of idx.releases.slice(MAX_RELEASES)) {
  rmSync(resolve(RELEASES_DIR, old.tag), { recursive: true, force: true });
}
idx.releases = idx.releases.slice(0, MAX_RELEASES);
writeFileSync(INDEX, JSON.stringify(idx, null, 2));

// mantém compatibilidade com o fluxo antigo de "last good build"
writeFileSync(
  resolve(ROOT, ".lovable/last-good-build.json"),
  JSON.stringify({ release: tag, timestamp, commit, outputPath: layout.outputPath }, null, 2),
);

console.log(`🏷️  Release ${tag} registrada (${readdirSync(target).length} entradas em ${layout.outputPath}/).`);
console.log(`↩️  Reverter: bun run rollback  |  bun run rollback -- --tag <tag>`);
