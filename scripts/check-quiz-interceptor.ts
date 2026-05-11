#!/usr/bin/env bun
/**
 * Build-time guard: garante que nenhuma chamada PROGRAMÁTICA a wa.me/api.whatsapp/tel
 * fique fora do interceptor global. Cliques em <a href="..."> são SEMPRE capturados
 * pelo GlobalWhatsAppQuizInterceptor em runtime, portanto não precisam de marcação.
 *
 * O que falha o build:
 *   - window.open("https://wa.me/...") ou window.open(`https://wa.me/...`)
 *   - location.href = "https://wa.me/..." ou tel:
 *   - location.assign("https://wa.me/...") / location.replace(...)
 *
 * Cada ocorrência precisa cair em uma destas exceções:
 *   1. Estar em rota administrativa (pages/admin/**, AdminLeads, Auth, components/admin/**)
 *   2. Estar dentro do próprio WhatsAppQuizDialog/OrcamentoQuiz/AgendarDiagnostico
 *      (são os destinos finais aprovados após o quiz)
 *   3. Ter um comentário "// quiz-allowed: <motivo>" na mesma linha ou anterior.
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
const ALLOWED_PREFIXES = [
  "pages/admin/",
  "pages/AdminPanel.tsx",
  "pages/AdminLeads.tsx",
  "pages/Auth.tsx",
  "components/admin/",
  // Destinos finais aprovados após o quiz
  "components/WhatsAppQuizDialog.tsx",
  "components/VideoGameQuizDialog.tsx",
  "pages/OrcamentoQuiz.tsx",
  "pages/AgendarDiagnostico.tsx",
];

// Padrões que de fato BURLAM o interceptor global (window.open, location.href etc.)
const BYPASS_PATTERNS: { name: string; rx: RegExp }[] = [
  {
    name: "window.open(wa.me)",
    rx: /window\.open\s*\(\s*[`'"][^`'"]*(?:wa\.me|api\.whatsapp\.com)/g,
  },
  {
    name: "window.open(tel:)",
    rx: /window\.open\s*\(\s*[`'"]tel:/g,
  },
  {
    name: "location.href = wa.me/tel",
    rx: /location\s*\.\s*href\s*=\s*[`'"][^`'"]*(?:wa\.me|api\.whatsapp\.com|tel:)/g,
  },
  {
    name: "location.assign|replace(wa.me/tel)",
    rx: /location\s*\.\s*(?:assign|replace)\s*\(\s*[`'"][^`'"]*(?:wa\.me|api\.whatsapp\.com|tel:)/g,
  },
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
    for (const { name, rx } of BYPASS_PATTERNS) {
      rx.lastIndex = 0;
      if (rx.test(lines[i])) {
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
    `✅ check-quiz-interceptor: ${files.length} arquivos verificados — nenhum bypass programático do interceptor.`
  );
  process.exit(0);
}

console.error(
  `\n❌ check-quiz-interceptor: ${violations.length} chamada(s) programática(s) que burlam o interceptor.\n`
);
console.error(
  "Cada chamada precisa cair em uma destas condições:\n" +
    "  1. Estar em rota administrativa (pages/admin/**, AdminLeads, Auth)\n" +
    "  2. Estar no fluxo já consentido (quiz dialog, OrcamentoQuiz, AgendarDiagnostico)\n" +
    "  3. Ter um comentário // quiz-allowed: <motivo> na linha (ou anterior)\n" +
    "\nPrefira disparar o evento custom: window.dispatchEvent(new CustomEvent('mds-open-quiz'))\n"
);
for (const v of violations) {
  console.error(`  ${v.file}:${v.line}  [${v.pattern}]  ${v.snippet}`);
}
process.exit(1);