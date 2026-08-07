/**
 * Relatório de paridade FAQ (DOM ↔ JSON-LD) por localidade.
 * Gera public/relatorios/faq-parity.csv e falha se alguma localidade
 * tiver schema divergente do conteúdo visível.
 */
import { mkdirSync, writeFileSync } from "fs";
import { resolve } from "path";
import { getLocalFaqs, buildLocalFaqSchema } from "../src/data/localFaqs";
import { BAIRRO_ROUTES } from "../src/data/bairroRoutes";
import { locations } from "../src/data/locations";

interface Row { escopo: string; local: string; perguntas: number; paridade: string }

const rows: Row[] = [];
const errors: string[] = [];

const check = (escopo: string, label: string, faqs: ReturnType<typeof getLocalFaqs>) => {
  const schema = buildLocalFaqSchema(faqs);
  const ok =
    schema.mainEntity.length === faqs.length &&
    faqs.every((f, i) => schema.mainEntity[i].name === f.q && schema.mainEntity[i].acceptedAnswer.text === f.a);
  if (!ok) errors.push(`${escopo} ${label}: schema FAQPage diverge do conteúdo visível.`);
  rows.push({ escopo, local: label, perguntas: faqs.length, paridade: ok ? "1:1" : "DIVERGENTE" });
};

for (const [slug, loc] of Object.entries(locations) as [string, { name: string; neighborhoods?: string[] }][]) {
  check("cidade", loc.name, getLocalFaqs({ city: loc.name }));
  for (const n of loc.neighborhoods ?? []) {
    check("bairro", `${n} — ${loc.name}`, getLocalFaqs({ city: loc.name, neighborhood: n }));
  }
}
for (const b of BAIRRO_ROUTES) {
  check("rota /bairro", `${b.neighborhood} — ${b.city}`, getLocalFaqs({ city: b.city, neighborhood: b.neighborhood }));
}

const csv = ["escopo,local,perguntas,paridade", ...rows.map((r) => `"${r.escopo}","${r.local}",${r.perguntas},${r.paridade}`)].join("\n");
mkdirSync(resolve("public/relatorios"), { recursive: true });
writeFileSync(resolve("public/relatorios/faq-parity.csv"), csv + "\n");

if (errors.length) {
  console.error("❌ FAQ sem paridade:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✅ faq-parity — ${rows.length} localidades com FAQPage 1:1 (relatório em public/relatorios/faq-parity.csv).`);
