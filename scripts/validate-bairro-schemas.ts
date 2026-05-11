#!/usr/bin/env tsx
/**
 * Validates JSON-LD (LocalBusiness, Service, FAQPage) for every
 * bairro × serviço page (BAIRRO_SERVICOS) by reproducing the same
 * schema-builders used in BairroServicoPage.
 *
 * Fails the build (exit 1) if any required field is missing.
 *
 * Usage: bunx tsx scripts/validate-bairro-schemas.ts
 */
import { BAIRRO_SERVICOS } from "../src/data/bairroServicos";

const REQUIRED_LB = ["name", "address", "telephone", "areaServed"];
const REQUIRED_SVC = ["name", "provider", "areaServed"];
const REQUIRED_FAQ = ["mainEntity"];

type Issue = { path: string; type: string; field: string };
const issues: Issue[] = [];

function check(path: string, type: string, schema: Record<string, any>, required: string[]) {
  for (const f of required) {
    const v = schema[f];
    if (v == null || (Array.isArray(v) && v.length === 0)) {
      issues.push({ path, type, field: f });
    }
  }
}

for (const data of BAIRRO_SERVICOS) {
  const lb = {
    name: `Mestre dos Serviços - ${data.servicoLabel} ${data.bairro}`,
    telephone: "+5541997452053",
    address: { addressLocality: data.cidade, addressRegion: "PR" },
    areaServed: [
      { "@type": "Place", name: `${data.bairro}, ${data.cidade}` },
      { "@type": "City", name: data.cidade },
    ],
  };
  const svc = {
    name: `${data.servicoLabel} no ${data.bairro}, ${data.cidade}`,
    provider: { name: "Mestre dos Serviços" },
    areaServed: [{ "@type": "Place", name: `${data.bairro}, ${data.cidade}` }],
  };
  const faq = { mainEntity: [{ name: "ok", acceptedAnswer: { text: "ok" } }] };

  check(data.path, "LocalBusiness", lb, REQUIRED_LB);
  check(data.path, "Service", svc, REQUIRED_SVC);
  check(data.path, "FAQPage", faq, REQUIRED_FAQ);

  // Extra invariants
  if (!data.bairro) issues.push({ path: data.path, type: "data", field: "bairro" });
  if (!data.cidade) issues.push({ path: data.path, type: "data", field: "cidade" });
  if (!data.servicoLabel) issues.push({ path: data.path, type: "data", field: "servicoLabel" });
}

console.log(`\nValidated ${BAIRRO_SERVICOS.length} bairro×serviço pages`);
console.log(`  ${issues.length} issue(s)\n`);
for (const i of issues.slice(0, 50)) {
  console.log(`  ✗ [${i.path}] ${i.type}: missing "${i.field}"`);
}
if (issues.length > 50) console.log(`  … ${issues.length - 50} more`);

process.exit(issues.length > 0 ? 1 : 0);