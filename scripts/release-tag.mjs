#!/usr/bin/env node
/**
 * Versionamento de build para rollback seguro.
 * Suporta .output (TanStack/Nitro) e dist (legado).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, rmSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const MODERN = resolve(ROOT, ".output");
const LEGACY = resolve(ROOT, "dist");
const BUILD_ROOT = existsSync(MODERN) ? MODERN : LEGACY;
const BUILD_DIR = BUILD_ROOT === MODERN ? ".output" : "dist";
const RELEASES_DIR = resolve(ROOT, ".lovable/releases");
const INDEX = resolve(ROOT, ".lovable/releases.json");
const MAX_RELEASES = 5;

const readIndex = () => (existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : { releases: [] });

if (process.argv.includes("--list")) {
  const idx = readIndex();
  if (!idx.releases.length) console.log("Nenhuma release registrada.");
  idx.releases.forEach((r, i) =>
    console.log(`${i === 0 ? "→" : " "} ${r.tag}  ${r.timestamp}  ${r.commit ?? ""}  ${r.buildDir ?? "dist"}`),
  );
  process.exit(0);
}

if (!existsSync(BUILD_ROOT)) {
  console.error("❌ Nenhum output de build encontrado (.output/ ou dist/). Rode `bun run build` antes de versionar.");
  process.exit(1);
}

let commit = "local";
try {
  commit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {}

const timestamp = new Date().toISOString();
const tag = `r-${timestamp.replace(/[-:]/g, "").slice(0, 15)}-${commit}`;
const target = resolve(RELEASES_DIR, tag);

mkdirSync(RELEASES_DIR, { recursive: true });
cpSync(BUILD_ROOT, target, { recursive: true });

const idx = readIndex();
idx.releases.unshift({ tag, timestamp, commit, buildDir: BUILD_DIR });
for (const old of idx.releases.slice(MAX_RELEASES)) {
  rmSync(resolve(RELEASES_DIR, old.tag), { recursive: true, force: true });
}
idx.releases = idx.releases.slice(0, MAX_RELEASES);
writeFileSync(INDEX, JSON.stringify(idx, null, 2));

writeFileSync(
  resolve(ROOT, ".lovable/last-good-build.json"),
  JSON.stringify({ release: tag, timestamp, commit, buildDir: BUILD_DIR }, null, 2),
);

console.log(`🏷️  Release ${tag} registrada (${readdirSync(target).length} entradas de ${BUILD_DIR}/).`);
console.log("↩️  Reverter: bun run rollback  |  bun run rollback -- --tag <tag>");
