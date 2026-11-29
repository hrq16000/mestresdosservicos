#!/usr/bin/env node
/**
 * Rollback com um único comando.
 * Releases novas registram buildDir (.output ou dist).
 */
import { existsSync, readFileSync, cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const arg = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const ROOT = process.cwd();
const RELEASES_DIR = resolve(ROOT, ".lovable/releases");
const INDEX = resolve(ROOT, ".lovable/releases.json");
const LEGACY_BACKUP = resolve(ROOT, ".lovable/last-good-build");
const LEGACY_MANIFEST = resolve(ROOT, ".lovable/last-good-build.json");

const index = existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : { releases: [] };

if (args.includes("--list")) {
  if (!index.releases.length) console.log("Nenhuma release versionada. Fallback: .lovable/last-good-build/");
  index.releases.forEach((r, i) =>
    console.log(`${i === 0 ? "→" : " "} ${r.tag}  ${r.timestamp}  ${r.commit ?? ""}  ${r.buildDir ?? "dist"}`),
  );
  process.exit(0);
}

const wantedTag = arg("tag");
const chosen = wantedTag ? index.releases.find((r) => r.tag === wantedTag) : index.releases[0];

let source = null;
let label = null;
let buildDir = "dist";

if (chosen && existsSync(resolve(RELEASES_DIR, chosen.tag))) {
  source = resolve(RELEASES_DIR, chosen.tag);
  label = `${chosen.tag} (${chosen.timestamp})`;
  buildDir = chosen.buildDir === ".output" ? ".output" : "dist";
} else if (!wantedTag && existsSync(LEGACY_BACKUP) && existsSync(LEGACY_MANIFEST)) {
  const manifest = JSON.parse(readFileSync(LEGACY_MANIFEST, "utf8"));
  source = LEGACY_BACKUP;
  label = `${manifest.release} (${manifest.timestamp})`;
  buildDir = manifest.buildDir === ".output" ? ".output" : "dist";
}

if (!source) {
  console.error("❌ Nenhuma build estável encontrada para restaurar.");
  console.error("   Liste as opções com: bun run rollback -- --list");
  process.exit(1);
}

const target = resolve(ROOT, buildDir);
console.log(`↩️  Restaurando release ${label} em ${buildDir}/…`);
rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });
console.log("✅ Rollback concluído. Publique novamente para promover a build estável.");
console.log("   Valide com: bun run smoke:prod");
