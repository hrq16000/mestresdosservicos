#!/usr/bin/env node
/**
 * Verificações de consistência de conteúdo:
 *  1) Componentes da Home não devem renderizar "R$ 99,99" mais de uma vez
 *     (excluindo strings de mensagens WhatsApp e schema JSON-LD).
 *  2) Âncoras críticas da Home (#cidades, #bairros) devem existir em
 *     pelo menos um arquivo de Index/CityQuickChips.
 */
import fs from "node:fs";
import path from "node:path";

const HOME_FILES = [
  "src/components/Hero.tsx",
  "src/components/HomeServicesQuickCTA.tsx",
  "src/components/CityQuickChips.tsx",
  "src/components/HomeFAQ.tsx",
  "src/components/PriceSection.tsx",
  "src/components/WhyChooseUs.tsx",
  "src/components/Testimonials.tsx",
];

const PRICE_RE = /R\$\s?99[,.]99/g;
// Remove conteúdo entre aspas (mensagens WhatsApp, hrefs, JSON-LD inline).
const stripStringLiterals = (src) =>
  src
    .replace(/`[\s\S]*?`/g, "")
    .replace(/"[^"\n]*"/g, "")
    .replace(/'[^'\n]*'/g, "");

let errors = 0;

for (const file of HOME_FILES) {
  if (!fs.existsSync(file)) continue;
  const src = fs.readFileSync(file, "utf8");
  // Conta apenas ocorrências em JSX visível (texto entre tags).
  const visible = stripStringLiterals(src);
  const count = (visible.match(PRICE_RE) || []).length;
  if (count > 1) {
    console.error(`✗ ${file}: "R$ 99,99" aparece ${count}× no markup visível (limite: 1).`);
    errors++;
  }
}

// Âncoras críticas da Home
const REQUIRED_ANCHORS = ["cidades", "bairros"];
const chipsSrc = fs.readFileSync("src/components/CityQuickChips.tsx", "utf8");
for (const a of REQUIRED_ANCHORS) {
  const re = new RegExp(`id=["']${a}["']`);
  if (!re.test(chipsSrc)) {
    console.error(`✗ CityQuickChips.tsx: âncora #${a} ausente.`);
    errors++;
  }
}

// Âncoras de cidade (cidade-curitiba, cidade-sao-jose-dos-pinhais, etc.)
const CITY_SLUGS = ["curitiba", "sao-jose-dos-pinhais", "pinhais", "piraquara", "colombo", "araucaria", "campo-largo"];
for (const slug of CITY_SLUGS) {
  const re = new RegExp(`cidade-${slug}`);
  if (!re.test(chipsSrc) && !/cidade-\$\{c\.city/.test(chipsSrc)) {
    console.error(`✗ CityQuickChips.tsx: âncora cidade-${slug} ausente.`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`\n${errors} problema(s) de consistência encontrado(s).`);
  process.exit(1);
}
console.log("✓ Consistência de conteúdo OK.");
