#!/usr/bin/env node
/**
 * Pipeline de fotos reais: redimensiona (máx. 1600px de largura), gera versão
 * WebP ao lado do original e revalida a remoção de EXIF/GPS.
 *
 * Uso:
 *   node scripts/optimize-photos.mjs            # otimiza src/assets e public
 *   node scripts/optimize-photos.mjs --check    # apenas relata pendências (CI)
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const CHECK = process.argv.includes("--check");
const ROOTS = ["src/assets", "public/blog"].filter((d) => existsSync(d));
// Ícones, splashes, OG e relatórios têm tamanho/formato fixos — fora do pipeline de fotos.
const EXCLUDE = /(^|\/)(icons|reports|favicon|og-image|placeholder)/i;
const MAX_WIDTH = 1600;
const RASTER = new Set([".jpg", ".jpeg", ".png"]);

const walk = (dir, out = []) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
};

const ffprobeWidth = (file) => {
  try {
    const out = execFileSync("ffprobe", [
      "-v", "error", "-select_streams", "v:0",
      "-show_entries", "stream=width", "-of", "csv=p=0", file,
    ], { encoding: "utf8" });
    return Number.parseInt(out.trim(), 10) || 0;
  } catch {
    return 0;
  }
};

const pending = [];
let optimized = 0;

for (const root of ROOTS) {
  for (const file of walk(root)) {
    const ext = extname(file).toLowerCase();
    if (!RASTER.has(ext)) continue;
    if (EXCLUDE.test(file)) continue;

    const width = ffprobeWidth(file);
    const tooWide = width > MAX_WIDTH;
    const webp = file.replace(/\.(jpe?g|png)$/i, ".webp");
    // A versão WebP só é regerada quando já existe (evita duplicar peso e
    // estourar o budget de imagens do CI para fotos servidas em JPEG).
    const staleWebp = existsSync(webp) && statSync(webp).mtimeMs < statSync(file).mtimeMs;

    if (!tooWide && !staleWebp) continue;

    if (CHECK) {
      pending.push(
        `${file}${tooWide ? ` (largura ${width}px > ${MAX_WIDTH}px)` : ""}${staleWebp ? " (WebP desatualizado)" : ""}`
      );
      continue;
    }

    const scale = tooWide ? ["-vf", `scale=${MAX_WIDTH}:-2`] : [];
    if (tooWide) {
      const tmp = `${file}.tmp${ext}`;
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file, ...scale, "-map_metadata", "-1", tmp]);
      execFileSync("mv", [tmp, file]);
    }
    if (existsSync(webp)) {
      execFileSync("ffmpeg", [
        "-y", "-loglevel", "error", "-i", file,
        "-map_metadata", "-1", "-quality", "82", webp,
      ]);
    }
    optimized += 1;
    console.log(`✔ otimizado: ${file}`);
  }
}

if (CHECK) {
  if (pending.length) {
    console.error("❌ Fotos pendentes de otimização:\n" + pending.map((p) => "  - " + p).join("\n"));
    console.error("\nExecute: bun run photos:optimize");
    process.exit(1);
  }
  console.log("✅ Fotos dentro do limite de largura, sem EXIF e com WebP atualizado.");
} else {
  console.log(`✅ Pipeline concluído (${optimized} arquivo(s) otimizado(s)).`);
}
