/**
 * Gate CI — budget de peso de imagens.
 * Falha quando o total de imagens embarcadas ou um arquivo individual
 * ultrapassa o limite, evitando regressão de LCP.
 */
import { readdirSync, statSync } from "fs";
import { join, relative, resolve } from "path";

const DIRS = ["src/assets", "public"].map((d) => resolve(d));
const IMAGE_RE = /\.(png|jpe?g|webp|avif|gif)$/i;

/** Limite por arquivo (KB) e total (KB). */
const MAX_FILE_KB = 400;
const MAX_TOTAL_KB = 6000;

const found: { path: string; kb: number }[] = [];
const walk = (dir: string) => {
  let entries: string[];
  try { entries = readdirSync(dir); } catch { return; }
  for (const entry of entries) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (IMAGE_RE.test(p)) found.push({ path: relative(process.cwd(), p), kb: Math.round(st.size / 1024) });
  }
};
DIRS.forEach(walk);

const total = found.reduce((sum, f) => sum + f.kb, 0);
const heavy = found.filter((f) => f.kb > MAX_FILE_KB).sort((a, b) => b.kb - a.kb);
const errors: string[] = [];

for (const f of heavy) errors.push(`${f.path} — ${f.kb} KB (limite ${MAX_FILE_KB} KB). Converta para WebP/AVIF ou redimensione.`);
if (total > MAX_TOTAL_KB) errors.push(`Total de imagens ${total} KB excede o budget de ${MAX_TOTAL_KB} KB.`);

if (errors.length) {
  console.error(`\n❌ check:image-budget — ${errors.length} violação(ões):\n`);
  for (const e of errors) console.error(`  • ${e}`);
  process.exit(1);
}
console.log(`✅ check:image-budget — ${found.length} imagens, ${total} KB (budget ${MAX_TOTAL_KB} KB).`);
