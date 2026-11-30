/**
 * Gate de CI: o número de WhatsApp não pode aparecer como texto visível.
 * Permitido apenas em links (wa.me / api.whatsapp.com / tel:) e em campos
 * estruturados de JSON-LD (`telephone`) — fonte da verdade em src/data/nap.ts.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const PATTERNS = [
  /\(?41\)?[\s.-]*9?[\s.-]*9745[\s.-]*2053/i, // formatos humanos: (41) 9 9745-2053
];

/** Linhas que carregam o número em contexto técnico permitido. */
const ALLOW_LINE =
  /(wa\.me|api\.whatsapp\.com|tel:|whatsapp\.com\/send|["']?telephone["']?\s*:|telefone\s*:|whatsapp\s*:|servicePhone\s*:|^\s*\/[^\/]*\d{10,}[^\/]*\/[gimsuy]*,?\s*$)/i;

/** Constantes/regex técnicas (`const WPP = "55..."`), nunca renderizadas como texto. */
const ALLOW_CONST = /(?:const|let|var|export const)\s+[A-Za-z_$][\w$]*\s*(?::[^=]+)?=\s*["'`/]/;

function walkSourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) return walkSourceFiles(file);
    if (!entry.isFile() || !/\.(ts|tsx)$/.test(entry.name)) return [];
    const normalizedFile = file.replaceAll(String.fromCharCode(92), "/");
    if (/\.test\./.test(normalizedFile) || normalizedFile.startsWith("src/lib/server/")) return [];
    return [file];
  });
}

const PUBLIC_TEXT_FILES = readdirSync("public", { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith(".txt"))
  .map((entry) => join("public", entry.name));

const FILES = [
  // Compatível com Node 20: varredura recursiva sem API globSync inexistente.
  ...walkSourceFiles("src"),
  "index.html",
  ...PUBLIC_TEXT_FILES,
];

const violations: string[] = [];

for (const file of FILES) {
  if (file === "src/data/nap.ts" || file === "scripts/check-phone-visibility.ts") continue;
  let content: string;
  try {
    content = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  content.split("\n").forEach((line, i) => {
    if (!PATTERNS.some((re) => re.test(line))) return;
    if (ALLOW_LINE.test(line) || ALLOW_CONST.test(line)) return;
    violations.push(`${file}:${i + 1} → ${line.trim().slice(0, 140)}`);
  });
}

if (violations.length > 0) {
  console.error("❌ Número de WhatsApp visível como texto (use apenas link wa.me / NAP estruturado):\n");
  violations.forEach((v) => console.error("  " + v));
  process.exit(1);
}

console.log(`✅ check:phone-visibility — nenhum número visível em ${FILES.length} arquivos.`);
