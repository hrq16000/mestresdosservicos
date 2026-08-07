#!/usr/bin/env node
/**
 * Gate fail-closed da rota /servicos/montagem-de-pc (RODADA 3L).
 *
 * - status != "confirmada"  -> a rota NAO pode existir em lugar nenhum.
 * - status === "confirmada" -> todas as capacidades centrais precisam de fonte
 *   documentada E a rota precisa estar completa (conteudo, FAQ, CTA, sitemap),
 *   sem promessa de desempenho nem preco fechado inventado.
 */
import fs from "node:fs";
import path from "node:path";

const ROUTE = "/servicos/montagem-de-pc";
const MANIFEST = ".capabilities/pc-assembly.json";
const errors = [];
const info = [];

if (!fs.existsSync(MANIFEST)) {
  console.error(`[pc-assembly] Manifesto ausente: ${MANIFEST}`);
  process.exit(1);
}
const man = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const approved = man.status === "confirmada";

const REQUIRED = [
  "montagem-fisica", "avaliacao-compatibilidade", "fonte-e-consumo", "refrigeracao",
  "bios-uefi", "instalacao-drivers", "teste-memoria", "teste-temperatura",
  "teste-estabilidade", "politica-pecas-do-cliente", "politica-garantia", "autorizacao-comercial",
];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git", ".lovable"].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const scanned = walk("src").concat(
  fs.existsSync("public") ? fs.readdirSync("public").filter((f) => f.endsWith(".xml")).map((f) => path.join("public", f)) : [],
);
const hits = scanned.filter((f) => fs.readFileSync(f, "utf8").includes(ROUTE));

if (!approved) {
  const missing = REQUIRED.filter((k) => !man.capabilities?.[k]?.confirmada);
  info.push(`status="${man.status}" — ${missing.length}/${REQUIRED.length} capacidades centrais sem comprovacao.`);
  if (hits.length) {
    errors.push(
      `Rota ${ROUTE} referenciada sem capacidade aprovada em:\n    - ${hits.join("\n    - ")}`,
    );
  } else {
    info.push(`Rota ${ROUTE} corretamente ausente do projeto (fail-closed OK).`);
  }
} else {
  for (const k of REQUIRED) {
    const c = man.capabilities?.[k];
    if (!c?.confirmada) errors.push(`Capacidade central nao confirmada: ${k}`);
    else if (!c.fonte) errors.push(`Capacidade "${k}" confirmada sem fonte documentada`);
  }
  if (!hits.length) errors.push(`status="confirmada" mas nenhuma referencia a ${ROUTE} foi encontrada.`);

  const page = scanned.find((f) => /MontagemDePc|MontagemPc/i.test(f) && f.endsWith(".tsx"));
  if (!page) errors.push("Pagina de montagem de PC nao encontrada em src/pages.");
  else {
    const src = fs.readFileSync(page, "utf8");
    const need = [
      ["BreadcrumbList", "JSON-LD BreadcrumbList"],
      ["FAQPage", "JSON-LD FAQPage"],
      ['"@type": "Service"', "JSON-LD Service"],
      ["rel=\"canonical\"", "canonical"],
      ["/servicos/manutencao-de-computador", "link interno de manutencao"],
      ["WhatsApp", "CTA de triagem"],
    ];
    for (const [needle, label] of need) if (!src.includes(needle)) errors.push(`Pagina sem ${label}.`);
    // H1: markup direto ou via hero empresarial (EnterpriseHero renderiza o <h1> a partir de `title`).
    if (!src.includes("<h1") && !/<EnterpriseHero[\s\S]*?title=/.test(src)) errors.push("Pagina sem H1.");

    const banned = [
      /m[aá]ximo desempenho garantido/i, /melhor fps/i, /sem gargalo/i,
      /at[eé] \d+ vezes mais r[aá]pido/i, /desempenho garantido/i, /setup dos sonhos/i,
    ];
    for (const re of banned) if (re.test(src)) errors.push(`Promessa de desempenho proibida: ${re}`);
    if (/R\$\s?\d/.test(src) && !/sob or[cç]amento|varia|a partir de/i.test(src)) {
      errors.push("Preco fechado sem contexto de variacao.");
    }
    const inSitemap = fs.existsSync("public") &&
      fs.readdirSync("public").some((f) => f.endsWith(".xml") && fs.readFileSync(path.join("public", f), "utf8").includes(ROUTE));
    if (!inSitemap) errors.push("Rota aprovada mas ausente dos sitemaps.");
  }
}

for (const i of info) console.log(`[pc-assembly] ${i}`);
if (errors.length) {
  console.error(`\n[pc-assembly] FALHOU (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("[pc-assembly] OK");
