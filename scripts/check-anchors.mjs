#!/usr/bin/env node
// Verifica unicidade de IDs de âncora dentro de cada arquivo de
// página/template e checa que as âncoras críticas existem.
import fs from "node:fs";
import path from "node:path";

const ROOTS = ["src/pages", "src/components"];
const REQUIRED_ANY = ["servicos-no-bairro", "atendemos-este-bairro"];

function walk(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (/\.(t|j)sx?$/.test(f)) out.push(p);
  }
  return out;
}

let errors = 0;
const filesWithRequired = new Set();

for (const root of ROOTS) {
  if (!fs.existsSync(root)) continue;
  for (const file of walk(root)) {
    const src = fs.readFileSync(file, "utf8");
    const ids = [...src.matchAll(/\bid=["']([a-z0-9-]+)["']/g)].map((m) => m[1]);
    const seen = new Map();
    for (const id of ids) {
      seen.set(id, (seen.get(id) ?? 0) + 1);
    }
    for (const [id, n] of seen) {
      if (n > 1) {
        console.error(`✗ ${file}: id "${id}" repetido ${n}× no mesmo arquivo`);
        errors++;
      }
    }
    for (const req of REQUIRED_ANY) {
      if (ids.includes(req)) filesWithRequired.add(req);
    }
  }
}

for (const req of REQUIRED_ANY) {
  if (!filesWithRequired.has(req)) {
    console.error(`✗ Âncora obrigatória não encontrada em nenhum template: #${req}`);
    errors++;
  } else {
    console.log(`✓ Âncora #${req} presente`);
  }
}

if (errors > 0) {
  console.error(`\n${errors} problema(s) encontrado(s).`);
  process.exit(1);
}
console.log("\nOK: âncoras únicas e obrigatórias presentes.");