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
  const byPage = new Map();
  for (const e of entries) {
    const key = `${e.scope} — ${e.page} (${e.project})`;
    byPage.set(key, e.violations || []);
  }
  const lines = ["| Página | Escopo | Projeto | Violações | Top regras |", "|---|---|---|---:|---|"];
  for (const e of entries) {
    const top = (e.violations || []).slice(0, 3).map((v) => `\`${v.id}\` (${v.impact || "?"} ×${v.count})`).join(", ") || "—";
    lines.push(`| ${e.page} | ${e.scope} | ${e.project} | ${(e.violations || []).length} | ${top} |`);
  }
  return lines.join("\n");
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