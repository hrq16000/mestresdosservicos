#!/usr/bin/env node
/**
 * Guardrail de preço: a taxa oficial de bancada é R$ 99,99.
 * Bloqueia qualquer ocorrência de "Bancada R$ 90" (e variações de espaçamento)
 * fora de src/pages/Admin.tsx.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const ALLOWLIST = new Set(["src/pages/Admin.tsx", "scripts/check-price-guardrail.mjs"]);
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", ".lovable", "coverage", "playwright-report", "test-results"]);
const EXT = /\.(ts|tsx|js|jsx|mjs|cjs|json|md|html|xml|txt|csv)$/i;
const PATTERN = /Bancada\s*(?:de\s*)?R\$\s*90(?![.,]?\d*[1-9])/i;

const offenders = [];

const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) { walk(full); continue; }
    if (!EXT.test(entry)) continue;
    const rel = relative(ROOT, full).replace(/\\/g, "/");
    if (ALLOWLIST.has(rel)) continue;
    const lines = readFileSync(full, "utf8").split("\n");
    lines.forEach((line, i) => {
      if (PATTERN.test(line)) offenders.push(`${rel}:${i + 1}  ${line.trim().slice(0, 140)}`);
    });
  }
};

walk(ROOT);

if (offenders.length) {
  console.error("❌ Guardrail de preço: 'Bancada R$ 90' encontrado fora de src/pages/Admin.tsx.");
  console.error("   Taxa oficial de bancada = R$ 99,99.\n");
  offenders.forEach((o) => console.error("   " + o));
  process.exit(1);
}

console.log("✅ Guardrail de preço OK — nenhuma ocorrência de 'Bancada R$ 90' fora do Admin.");
