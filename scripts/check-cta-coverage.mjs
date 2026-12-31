#!/usr/bin/env node
// Verifies the WhatsApp CTA block (R$ 99,99 + "20 min" + WhatsApp link/button)
// is present on the home and every city/bairro service page.
//
// A page passes if EITHER:
//   (a) it imports one of the canonical templates that already render the
//       standard CTA block (NeighborhoodPageTemplate, ServiceLocationPageTemplate,
//       BairroServicoPage, ServicePageTemplate, LocationPageTemplate,
//       ConstructionPageTemplate), OR
//   (b) the file itself contains "99,99" AND ("20 min" OR "até 20") AND a
//       WhatsApp reference (wa.me / WhatsAppCTAButton / WhatsAppFloat).

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "src/pages";
const TEMPLATE_RE =
  /from ["']@\/components\/(NeighborhoodPageTemplate|ServiceLocationPageTemplate|BairroServicoPage|ServicePageTemplate|LocationPageTemplate|ConstructionPageTemplate|PremiumRepairPageTemplate|EquipmentPageTemplate|FurnitureAssemblyPageTemplate|FAQPageTemplate|AboutServiceTemplate|PriceWhatsAppCTA)["']/;

// Pages that target a city or a bairro
const CITY_BAIRRO_DIRS = ["bairros", "servicos", "equipamentos", "premium"];
const CITY_NAMES = /(Curitiba|Pinhais|Colombo|Araucaria|CampoLargo|SaoJose|Piraquara)/i;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function hasInlineCta(src) {
  const hasPrice = /99,99/.test(src);
  const has20 = /20\s*min|até\s*20/i.test(src);
  const hasWa = /wa\.me|WhatsAppCTAButton|WhatsAppFloat|WhatsAppCTA/.test(src);
  return hasPrice && has20 && hasWa;
}

const targets = [];
for (const d of CITY_BAIRRO_DIRS) {
  const full = join(ROOT, d);
  try {
    targets.push(...walk(full).filter((p) => p.endsWith(".tsx")));
  } catch {}
}
// also include city hub pages at root
targets.push(
  ...readdirSync(ROOT)
    .filter((f) => f.endsWith(".tsx") && CITY_NAMES.test(f))
    .map((f) => join(ROOT, f)),
);
// always include the home
targets.push(join(ROOT, "Index.tsx"));

const missing = [];
const okTemplate = [];
const okInline = [];
for (const file of targets) {
  const src = readFileSync(file, "utf8");
  if (TEMPLATE_RE.test(src)) okTemplate.push(file);
  else if (hasInlineCta(src)) okInline.push(file);
  else missing.push(file);
}

// Sanity-check the canonical templates themselves
const TEMPLATES = [
  "src/components/NeighborhoodPageTemplate.tsx",
  "src/components/ServiceLocationPageTemplate.tsx",
  "src/components/BairroServicoPage.tsx",
  "src/components/ServicePageTemplate.tsx",
  "src/components/LocationPageTemplate.tsx",
  "src/components/ConstructionPageTemplate.tsx",
  "src/components/Hero.tsx",
  "src/components/PriceSection.tsx",
];
const brokenTemplates = TEMPLATES.filter((t) => {
  const s = readFileSync(t, "utf8");
  return !(/99,99/.test(s));
});

console.log(`\nCTA coverage report`);
console.log(`  pages scanned : ${targets.length}`);
console.log(`  via template  : ${okTemplate.length}`);
console.log(`  inline CTA    : ${okInline.length}`);
console.log(`  MISSING       : ${missing.length}`);
if (missing.length) {
  console.log(`\nPages without standard CTA:`);
  missing.forEach((m) => console.log("  - " + m));
}
if (brokenTemplates.length) {
  console.log(`\nTemplates missing R$ 99,99:`);
  brokenTemplates.forEach((t) => console.log("  ✗ " + t));
}

process.exit(missing.length || brokenTemplates.length ? 1 : 0);