#!/usr/bin/env node
/**
 * Gate: nenhum endereço de e-mail pode aparecer em conteúdo/UI público.
 *
 * O contato é exclusivamente pela triagem guiada (WhatsApp). Campos de
 * formulário e código de backend (supabase/) continuam permitidos, pois não
 * expõem endereço algum ao visitante.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, sep } from "node:path";

const ROOTS = ["src", "public"];
const EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".md", ".txt", ".html", ".json", ".xml"]);
const SKIP_DIRS = new Set(["node_modules", "dist", ".git"]);
// Domínios de exemplo usados em placeholders de formulário / seeds locais.
const ALLOWED = [/@example\.(com|org)/i, /@local\.test/i, /@dominio\./i, /@empresa\./i];
const EMAIL_RX = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const MAILTO_RX = /mailto:/gi;

const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const p = join(dir, entry);
    // Testes de src não são conteúdo publicado. Em public, verificar tudo,
    // inclusive arquivos com nomes de teste: são servidos ao visitante.
    const parts = p.split(sep);
    if (parts[0] === "src" && (
      parts.slice(1).some((part) => ["test", "tests", "__tests__"].includes(part)) ||
      /\.(?:test|spec)\.[cm]?[jt]sx?$/.test(entry)
    )) continue;
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (EXTS.has(extname(p))) files.push(p);
  }
};
ROOTS.forEach((r) => {
  try {
    walk(r);
  } catch {
    /* pasta ausente */
  }
});

const offenders = [];
for (const file of files) {
  const content = readFileSync(file, "utf8");
  content.split("\n").forEach((line, i) => {
    // Guardas de protocolo (ex.: url.startsWith("mailto:")) não expõem endereços.
    if (/startsWith\(/.test(line)) return;
    const hits = [...(line.match(EMAIL_RX) ?? []), ...(line.match(MAILTO_RX) ?? [])].filter(
      (hit) => !ALLOWED.some((rx) => rx.test(hit)),
    );
    if (hits.length) offenders.push(`${file}:${i + 1} → ${hits.join(", ")}`);
  });
}

if (offenders.length) {
  console.error("❌ Endereços de e-mail encontrados na UI/conteúdo público:");
  offenders.forEach((o) => console.error("   " + o));
  console.error("\nUse a triagem guiada (#agendamento) como único canal de contato.");
  process.exit(1);
}

console.log(`✅ Sem e-mails expostos (${files.length} arquivos verificados).`);
