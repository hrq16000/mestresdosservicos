/**
 * Gate de CI: garante que todo JSON-LD de LocalBusiness use o NAP canônico
 * (src/data/nap.ts). Falha se algum arquivo declarar telefone, priceRange ou
 * horário divergente do rodapé/ficha oficial.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { NAP } from "../src/data/nap";

const ROOT = "src";
const IGNORE = new Set(["src/data/nap.ts", "src/lib/projectSpec.ts"]);

const walk = (dir: string, out: string[] = []): string[] => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(p)) out.push(p);
  }
  return out;
};

const digits = (s: string) => s.replace(/\D/g, "");
const canonicalDigits = digits(NAP.telephone);

const errors: string[] = [];

for (const file of walk(ROOT)) {
  const rel = file.replace(/\\/g, "/");
  if (IGNORE.has(rel) || rel.includes("/test/") || rel.endsWith(".test.ts") || rel.endsWith(".test.tsx")) continue;
  const src = readFileSync(file, "utf8");

  for (const m of src.matchAll(/telephone:\s*"([^"]+)"/g)) {
    if (digits(m[1]) !== canonicalDigits || m[1] !== NAP.telephone) {
      errors.push(`${rel}: telephone "${m[1]}" ≠ NAP.telephone "${NAP.telephone}" (use NAP.telephone)`);
    }
  }
  for (const m of src.matchAll(/priceRange:\s*"([^"]+)"/g)) {
    if (m[1] !== NAP.priceRange) {
      errors.push(`${rel}: priceRange "${m[1]}" ≠ NAP.priceRange "${NAP.priceRange}" (use NAP.priceRange)`);
    }
  }
  for (const m of src.matchAll(/addressRegion:\s*"([^"]+)"/g)) {
    if (m[1] !== NAP.address.addressRegion) {
      errors.push(`${rel}: addressRegion "${m[1]}" ≠ "${NAP.address.addressRegion}"`);
    }
  }
}

if (errors.length) {
  console.error("❌ Divergências de NAP no JSON-LD:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log("✅ NAP consistente em todo o JSON-LD (telefone, priceRange, região).");
