#!/usr/bin/env node
/**
 * Rollback com um único comando.
 *
 *   bun run rollback                 → restaura a última release estável
 *   bun run rollback -- --tag <tag>  → restaura uma release específica
 *   bun run rollback -- --list       → lista as releases disponíveis
 *
 * As releases são gravadas por scripts/release-tag.mjs (rodado no postbuild)
 * em .lovable/releases/<tag>/, com índice em .lovable/releases.json.
 * Fallback: .lovable/last-good-build/ (fluxo antigo do health-check).
 */
import { existsSync, readFileSync, cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { buildOutput } from "./build-output.mjs";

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
  index.releases.forEach((r, i) => console.log(`${i === 0 ? "→" : " "} ${r.tag}  ${r.timestamp}  ${r.commit ?? ""}`));
  process.exit(0);
}

const wantedTag = arg("tag");
const chosen = wantedTag
  ? index.releases.find((r) => r.tag === wantedTag)
  : index.releases[0];

let source = null;
let label = null;
let outputPath = "dist";

if (chosen && existsSync(resolve(RELEASES_DIR, chosen.tag))) {
  source = resolve(RELEASES_DIR, chosen.tag);
  label = `${chosen.tag} (${chosen.timestamp})`;
  outputPath = chosen.outputPath ?? "dist";
} else if (!wantedTag && existsSync(LEGACY_BACKUP) && existsSync(LEGACY_MANIFEST)) {
  const manifest = JSON.parse(readFileSync(LEGACY_MANIFEST, "utf8"));
  source = LEGACY_BACKUP;
  label = `${manifest.release} (${manifest.timestamp})`;
  outputPath = manifest.outputPath ?? "dist";
}

if (!source) {
  console.error("❌ Nenhuma build estável encontrada para restaurar.");
  console.error("   Liste as opções com: bun run rollback -- --list");
  process.exit(1);
}

const layout = buildOutput(ROOT, outputPath);
if (buildOutput(ROOT).outputPath !== outputPath && existsSync(buildOutput(ROOT).root)) {
  console.error("❌ Snapshot de outro layout. Preserve a build atual; restaure em diretório isolado.");
  process.exit(1);
}
console.log(`↩️  Restaurando release ${label} em ${outputPath}…`);
rmSync(layout.root, { recursive: true, force: true });
cpSync(source, layout.root, { recursive: true });
console.log("✅ Rollback concluído. Publique novamente para promover a build estável.");
console.log("   Valide com: bun run smoke:prod");
