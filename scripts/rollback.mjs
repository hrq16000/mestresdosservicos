#!/usr/bin/env node
/**
 * Rollback manual para a última build estável.
 * Use quando o health-check falhar e o rollback automático não rodar
 * (ex.: ambiente onde dist/ é regerado externamente).
 *
 * Como funciona:
 *  1. Health-check pós-build copia a build aprovada para
 *     .lovable/last-good-build/ e grava metadados em
 *     .lovable/last-good-build.json (release + timestamp).
 *  2. Este script copia .lovable/last-good-build/ → dist/ e imprime a
 *     release restaurada.
 *
 * Uso:
 *   node scripts/rollback.mjs
 */
import { existsSync, readFileSync, cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(process.cwd(), "dist");
const BACKUP = resolve(process.cwd(), ".lovable/last-good-build");
const MANIFEST = resolve(process.cwd(), ".lovable/last-good-build.json");

if (!existsSync(BACKUP) || !existsSync(MANIFEST)) {
  console.error("❌ Nenhuma build estável encontrada em .lovable/last-good-build.");
  console.error("   Rode `npm run build` em uma versão sabidamente boa antes.");
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
console.log(`↩️  Restaurando release ${manifest.release} (build ${manifest.timestamp})…`);
rmSync(ROOT, { recursive: true, force: true });
cpSync(BACKUP, ROOT, { recursive: true });
console.log("✅ Rollback concluído. Publique novamente para promover a build estável.");