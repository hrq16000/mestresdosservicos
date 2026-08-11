#!/usr/bin/env node
/**
 * Remove EXIF/GPS de fotos antes de publicar (Google Business, galerias, provas
 * de bancada) e sinaliza arquivos com dados pessoais/localização.
 *
 * Uso:
 *   node scripts/scrub-photo-metadata.mjs <pasta|arquivo> [--out=dir] [--check]
 *
 * --check  Apenas audita e falha (exit 1) se encontrar GPS/EXIF sensível.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, copyFileSync } from "node:fs";
import { basename, extname, join, resolve } from "node:path";

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--"));
const checkOnly = args.includes("--check");
const outArg = args.find((a) => a.startsWith("--out="));
const outDir = outArg ? resolve(outArg.slice(6)) : null;

if (!target) {
  console.error("Uso: node scripts/scrub-photo-metadata.mjs <pasta|arquivo> [--out=dir] [--check]");
  process.exit(2);
}

const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tiff", ".heic"]);
const SENSITIVE = [/^GPS/i, /Serial/i, /OwnerName/i, /Artist/i, /Author/i, /Creator/i, /UserComment/i, /Copyright/i, /Make$/i, /Model$/i, /DateTimeOriginal/i];

const collect = (p, acc = []) => {
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach((f) => collect(join(p, f), acc));
  else if (EXT.has(extname(p).toLowerCase())) acc.push(p);
  return acc;
};

const has = (bin) => {
  try { execFileSync("which", [bin], { stdio: "ignore" }); return true; } catch { return false; }
};

if (!has("exiftool")) {
  console.error("❌ exiftool não encontrado. Instale com: nix run nixpkgs#exiftool -- -ver");
  process.exit(2);
}

const files = collect(resolve(target));
if (!files.length) {
  console.log("Nenhuma imagem encontrada.");
  process.exit(0);
}
if (outDir && !existsSync(outDir)) mkdirSync(outDir, { recursive: true });

let flagged = 0;
for (const file of files) {
  const json = JSON.parse(execFileSync("exiftool", ["-json", "-n", file], { encoding: "utf8" }))[0] ?? {};
  const hits = Object.keys(json).filter((k) => SENSITIVE.some((re) => re.test(k)));
  const gps = hits.filter((k) => /^GPS/i.test(k));

  if (hits.length) {
    flagged++;
    console.log(`${gps.length ? "📍" : "⚠️ "} ${basename(file)} — metadados sensíveis: ${hits.join(", ")}`);
  } else {
    console.log(`✅ ${basename(file)} — limpo`);
  }

  if (checkOnly) continue;

  let dest = file;
  if (outDir) {
    dest = join(outDir, basename(file));
    copyFileSync(file, dest);
  }
  execFileSync("exiftool", ["-all=", "-overwrite_original", "-q", dest]);
}

if (checkOnly && flagged) {
  console.error(`\n❌ ${flagged} arquivo(s) com EXIF/GPS. Rode sem --check para limpar antes de publicar.`);
  process.exit(1);
}
console.log(`\n✅ ${files.length} arquivo(s) processado(s)${checkOnly ? " (somente auditoria)" : " — EXIF/GPS removidos"}.`);
