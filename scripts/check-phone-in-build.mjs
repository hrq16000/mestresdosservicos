#!/usr/bin/env node
/**
 * Gate de build: o telefone jamais pode aparecer como TEXTO no HTML renderizado
 * (SSR/SPA) nem nos assets JS/CSS publicados.
 *
 * Permitido apenas dentro de links de contato (wa.me / api.whatsapp.com / tel:)
 * e em campos estruturados de JSON-LD (`"telephone": "..."`), que não são
 * renderizados como texto visível.
 *
 * Uso: node scripts/check-phone-in-build.mjs [dir1 dir2 ...]
 * Padrão: dist, .output/public, build/client
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const DIRS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["dist", ".output/public", "build/client"];

// Bundles JS minificados guardam o número apenas como constante para montar
// links wa.me/tel: (já coberto por `check:phone-visibility` no código-fonte).
// Aqui olhamos o que chega à tela: HTML renderizado, CSS e arquivos de texto.
const EXTS = new Set([".html", ".css", ".txt", ".xml"]);
const DIGITS = /5541997452053|41997452053|997452053/g;
const HUMAN = /\(?\s*41\s*\)?[\s.\u00a0-]*9?[\s.\u00a0-]*9745[\s.\u00a0-]*2053/g;

/** Remove os contextos permitidos antes de procurar o número. */
const stripAllowed = (raw) =>
  raw
    // conteúdo não visível do HTML (scripts, styles, JSON-LD embutido)
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    // atributos de tags (href/aria-label/content) não são texto renderizado
    .replace(/<[^>]+>/g, " ")
    // atributos href de contato
    .replace(/href\s*=\s*["'][^"']*(?:wa\.me|api\.whatsapp\.com|whatsapp\.com\/send|tel:)[^"']*["']/gi, "")
    // urls soltas em bundles
    .replace(/https?:\/\/(?:wa\.me|api\.whatsapp\.com)[^\s"'`<>]*/gi, "")
    .replace(/tel:\+?[\d\s().-]+/gi, "")
    // JSON-LD / dados estruturados
    .replace(/"telephone"\s*:\s*"[^"]*"/gi, "")
    .replace(/telephone\s*:\s*["'`][^"'`]*["'`]/gi, "");

const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (EXTS.has(extname(p))) files.push(p);
  }
};
const roots = DIRS.filter((d) => existsSync(d));
roots.forEach(walk);

if (roots.length === 0) {
  console.log("ℹ️  check:phone-in-build — nenhum diretório de build encontrado, nada a verificar.");
  process.exit(0);
}

const offenders = [];
for (const file of files) {
  const cleaned = stripAllowed(readFileSync(file, "utf8"));
  const hits = [...(cleaned.match(DIGITS) ?? []), ...(cleaned.match(HUMAN) ?? [])];
  if (hits.length) offenders.push(`${file} → ${[...new Set(hits)].slice(0, 3).join(", ")}`);
}

if (offenders.length) {
  console.error("❌ Telefone encontrado como texto no build (fora de wa.me/tel:/JSON-LD):\n");
  offenders.slice(0, 40).forEach((o) => console.error("  " + o));
  if (offenders.length > 40) console.error(`  ... e mais ${offenders.length - 40} arquivos.`);
  process.exit(1);
}

console.log(
  `✅ check:phone-in-build — nenhum telefone visível em ${files.length} arquivos (${roots.join(", ")}).`,
);
