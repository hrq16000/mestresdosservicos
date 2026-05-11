#!/usr/bin/env bun
/**
 * Build-time guard: garante que nenhum link tel: ou wa.me/api.whatsapp.com
 * fique fora do interceptor global do quiz.
 *
 * Regras:
 *  - Páginas em /admin/** podem usar tel: livremente (admin liga para leads).
 *  - Páginas em /auth/** idem.
 *  - Qualquer outra ocorrência precisa estar marcada com data-no-quiz="true"
 *    OU acompanhada de um comentário "// quiz-allowed: <motivo>" na mesma
 *    ou linha anterior.
 *  - O próprio interceptor (GlobalWhatsAppQuizInterceptor.tsx) é ignorado.
 *
 * Falha o build com exit 1 ao encontrar violações.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(process.cwd(), "src");
const PROJECT_ROOT = process.cwd();

const SCAN_EXTS = new Set([".tsx", ".ts", ".jsx", ".js"]);
const IGNORE_FILES = new Set([
  "components/GlobalWhatsAppQuizInterceptor.tsx",
  "lib/whatsappTemplates.ts",
  "lib/track.ts",
]);
const ALLOWED_PREFIXES = ["pages/admin/", "pages/AdminPanel.tsx", "pages/AdminLeads.tsx", "pages/Auth.tsx", "components/admin/"];

const TARGET_PATTERNS: { name: string; rx: RegExp }[] = [
  { name: "tel:", rx: /href\s*=\s*[`'"]tel:/g },
  { name: "wa.me", rx: /https?:\/\/wa\.me\//g },
  { name: "api.whatsapp.com", rx: /https?:\/\/api\.whatsapp\.com\//g },
];

const walk = (dir: string, out: string[] = []): string[] => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if ([...SCAN_EXTS].some((e) => full.endsWith(e))) out.push(full);
  }
  return out;
};

type Violation = { file: string; line: number; pattern: string; snippet: string };

const isAllowedFile = (rel: string) =>
  ALLOWED_PREFIXES.some((p) => rel.startsWith(p)) || IGNORE_FILES.has(rel);

const lineIsAllowlisted = (lines: string[], idx: number) => {
  const cur = lines[idx];
  const prev = idx > 0 ? lines[idx - 1] : "";
  if (/data-no-quiz\s*=\s*["']true["']/.test(cur)) return true;
  if (/quiz-allowed:/i.test(cur) || /quiz-allowed:/i.test(prev)) return true;
  return false;
};

const violations: Violation[] = [];
const files = walk(ROOT);

for (const file of files) {
  const rel = relative(PROJECT_ROOT, file).replace(/\\/g, "/").replace(/^src\//, "");
  if (isAllowedFile(rel)) continue;
  const content = readFileSync(file, "utf8");
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    for (const { name, rx } of TARGET_PATTERNS) {
      rx.lastIndex = 0;
      if (rx.test(lines[i])) {
        // Verifica também o bloco JSX vizinho (até 6 linhas) para data-no-quiz.
        const block = lines.slice(Math.max(0, i - 6), i + 7).join("\n");
        if (/data-no-quiz\s*=\s*["']true["']/.test(block)) continue;
        if (lineIsAllowlisted(lines, i)) continue;
        violations.push({
          file: rel,
          line: i + 1,
          pattern: name,
          snippet: lines[i].trim().slice(0, 200),
        });
      }
    }
  }
}

if (violations.length === 0) {
  console.log(
    `✅ check-quiz-interceptor: ${files.length} arquivos verificados — todos os tel:/wa.me passam pelo interceptor.`
  );
  process.exit(0);
}

console.error(
  `\n❌ check-quiz-interceptor: ${violations.length} ocorrência(s) de tel:/wa.me sem cobertura do interceptor.\n`
);
console.error(
  "Cada link visível precisa cair em uma destas condições:\n" +
    "  1. Estar em rota administrativa (pages/admin/**, AdminLeads, Auth)\n" +
    "  2. Ter o atributo data-no-quiz=\"true\" no elemento ou em um ancestral próximo\n" +
    "  3. Ter um comentário // quiz-allowed: <motivo> na linha (ou anterior)\n"
);
for (const v of violations) {
  console.error(`  ${v.file}:${v.line}  [${v.pattern}]  ${v.snippet}`);
}
console.error(
  "\nPara CTAs públicos use <WhatsAppCTAButton /> ou WhatsAppFloat — eles abrem o quiz com aceite de termos.\n"
);
process.exit(1);