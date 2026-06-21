#!/usr/bin/env node
/**
 * Consolida o relatório bruto gerado por `e2e/facilities-a11y.spec.ts`
 * (reports/a11y-facilities.json) e a cobertura dos testes Vitest
 * (vitest --coverage) em um único Markdown legível para revisão rápida.
 *
 * Uso:
 *   bunx vitest run --coverage --reporter=json --outputFile=reports/vitest.json
 *   bunx playwright test e2e/facilities-a11y.spec.ts
 *   node scripts/a11y-coverage-report.mjs
 *
 * Saída: reports/a11y-coverage.md
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const REPORTS = path.resolve(process.cwd(), "reports");
const A11Y = path.join(REPORTS, "a11y-facilities.json");
const VITEST = path.join(REPORTS, "vitest.json");
const OUT = path.join(REPORTS, "a11y-coverage.md");

async function readJsonSafe(file) {
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    return null;
  }
}

function summarizeA11y(entries) {
  if (!entries?.length) return "_Nenhum relatório de a11y encontrado. Rode `bunx playwright test e2e/facilities-a11y.spec.ts` primeiro._";
  const totals = { critical: 0, serious: 0, moderate: 0, minor: 0, unknown: 0 };
  for (const e of entries) {
    for (const v of e.violations || []) {
      const k = (v.impact || "unknown");
      totals[k] = (totals[k] || 0) + 1;
    }
  }
  const summary = [
    "### Resumo por severidade",
    "",
    "| Critical | Serious | Moderate | Minor | Unknown |",
    "|---:|---:|---:|---:|---:|",
    `| ${totals.critical} | ${totals.serious} | ${totals.moderate} | ${totals.minor} | ${totals.unknown} |`,
    "",
    totals.critical > 0
      ? "> ⛔ Existem violações **critical** — o build E2E falhou. Corrija antes do merge."
      : "> ✅ Nenhuma violação **critical**. Severidades menores são informativas e não quebram o build.",
    "",
  ].join("\n");
  const lines = ["### Detalhes por página", "", "| Página | Escopo | Projeto | Violações | Top regras |", "|---|---|---|---:|---|"];
  for (const e of entries) {
    const top = (e.violations || []).slice(0, 3).map((v) => `\`${v.id}\` (${v.impact || "?"} ×${v.count})`).join(", ") || "—";
    lines.push(`| ${e.page} | ${e.scope} | ${e.project} | ${(e.violations || []).length} | ${top} |`);
  }
  return summary + "\n" + lines.join("\n");
}

function summarizeCoverage(vitest) {
  if (!vitest?.coverageMap) return "_Sem dados de cobertura. Rode `bunx vitest run --coverage`._";
  const targets = ["FacilitiesNav", "FacilitiesInlineLinks", "MediaRequiredNotice", "routePrefetch"];
  const rows = ["| Arquivo | Stmts | Branches | Funções | Linhas |", "|---|---:|---:|---:|---:|"];
  for (const [file, data] of Object.entries(vitest.coverageMap)) {
    if (!targets.some((t) => file.includes(t))) continue;
    const pct = (m) => (m?.pct ?? 0).toFixed(1) + "%";
    rows.push(`| ${file.replace(process.cwd(), "")} | ${pct(data.statements)} | ${pct(data.branches)} | ${pct(data.functions)} | ${pct(data.lines)} |`);
  }
  return rows.length > 2 ? rows.join("\n") : "_Nenhum arquivo alvo coberto ainda._";
}

const a11y = await readJsonSafe(A11Y);
const vitest = await readJsonSafe(VITEST);

const md = `# Relatório de A11y + Cobertura — Facilities & Mídia

_Gerado em ${new Date().toISOString()}_

## 🧪 Acessibilidade (axe-core) — FacilitiesNav & FacilitiesInlineLinks

${summarizeA11y(a11y)}

## 📊 Cobertura Vitest — componentes de navegação e gate de mídia

${summarizeCoverage(vitest)}

## 📁 Fontes
- \`reports/a11y-facilities.json\` (Playwright + axe-core)
- \`reports/vitest.json\` (Vitest --coverage)
`;

await fs.mkdir(REPORTS, { recursive: true });
await fs.writeFile(OUT, md);
console.log(`✓ Relatório consolidado escrito em ${OUT}`);