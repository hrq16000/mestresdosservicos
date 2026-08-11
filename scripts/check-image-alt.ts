/**
 * Gate CI — alt text global.
 * Falha quando alguma <img> do app está sem alt, com alt vazio,
 * com alt genérico ("imagem", "foto", "logo", "banner"…) ou apontando
 * para placeholder.svg fora de estados de fallback declarados.
 */
import { readFileSync, readdirSync, statSync } from "fs";
import { join, relative, resolve } from "path";

const ROOT = resolve("src");
const GENERIC = /^(imagem|image|foto|photo|picture|banner|logo|icone|ícone|icon|thumbnail|thumb|img|placeholder|alt)\.?$/i;

const files: string[] = [];
const walk = (dir: string) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|jsx)$/.test(p) && !/\.(test|spec)\.(tsx|jsx)$/.test(p)) files.push(p);
  }
};
walk(ROOT);

const errors: string[] = [];

for (const file of files) {
  const code = readFileSync(file, "utf8");
  const rel = relative(process.cwd(), file);
  const imgs = code.matchAll(/<img\s[^>]*?\/?>/gs);
  for (const m of imgs) {
    const tag = m[0];
    const line = code.slice(0, m.index ?? 0).split("\n").length;
    const where = `${rel}:${line}`;
    if (!/\balt\s*=/.test(tag)) {
      errors.push(`<img> sem alt — ${where}`);
      continue;
    }
    const literal = tag.match(/\balt\s*=\s*"([^"]*)"/);
    if (literal) {
      const value = literal[1].trim();
      if (!value) {
        // alt="" só é aceito em imagem decorativa marcada com aria-hidden
        if (!/aria-hidden/.test(tag)) errors.push(`alt vazio sem aria-hidden — ${where}`);
      }
      else if (GENERIC.test(value)) errors.push(`alt genérico ("${value}") — ${where}`);
      else if (value.length < 8) errors.push(`alt curto demais ("${value}") — ${where}`);
    }
    if (/src\s*=\s*"\/?placeholder\.svg"/.test(tag)) {
      errors.push(`<img> apontando para placeholder.svg — ${where}`);
    }
  }
}

if (errors.length) {
  console.error(`\n❌ check:image-alt — ${errors.length} problema(s) de alt text:\n`);
  for (const e of errors) console.error(`  • ${e}`);
  process.exit(1);
}
console.log(`✅ check:image-alt — ${files.length} arquivos varridos, nenhum problema de alt text.`);
