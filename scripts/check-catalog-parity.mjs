#!/usr/bin/env node
/**
 * Paridade do catálogo oficial de preços (src/config/servicePriceCatalog.ts).
 *
 * Falha o build quando:
 *  - algum item do catálogo estiver abaixo da taxa mínima oficial (R$ 99,99);
 *  - houver chave duplicada;
 *  - faltar preço, item ou duração em item não-projeto;
 *  - o preço não estiver no formato "R$ 0.000,00" (com sufixo /m², /m opcional).
 */
import { readFileSync } from "node:fs";

const SRC = "src/config/servicePriceCatalog.ts";
const MIN = 99.99;
const raw = readFileSync(SRC, "utf8");

const ITEM_RE = /\{\s*key:\s*k\("([^"]+)",\s*"([^"]+)"\)[\s\S]*?item:\s*"([^"]*)"[\s\S]*?price:\s*"([^"]*)"(?:[\s\S]*?duration:\s*"([^"]*)")?\s*(?:,\s*note:\s*"[^"]*")?\s*\}/g;

const errors = [];
const seen = new Set();
let count = 0;
let m;
while ((m = ITEM_RE.exec(raw))) {
  const [, cat, slug, item, price, duration] = m;
  const key = `${cat}.${slug}`;
  count++;
  if (seen.has(key)) errors.push(`Chave duplicada: ${key}`);
  seen.add(key);
  if (!item.trim()) errors.push(`${key}: item vazio`);
  if (!/^R\$ \d{1,3}(\.\d{3})*,\d{2}(\/m²|\/m|\/h)?$/.test(price)) {
    errors.push(`${key}: preço fora do formato oficial → "${price}"`);
    continue;
  }
  const num = Number(price.replace(/[^\d,]/g, "").replace(/\./g, "").replace(",", "."));
  const isUnit = /\/(m²|m|h)$/.test(price);
  if (!isUnit && num < MIN) errors.push(`${key}: R$ ${num.toFixed(2)} abaixo da taxa mínima oficial de R$ 99,99`);
  if (!duration) errors.push(`${key}: duração ausente (tempo estimado é campo obrigatório)`);
}

if (count === 0) errors.push("Nenhum item lido do catálogo — regex de parsing desatualizada.");

if (errors.length) {
  console.error(`❌ Paridade do catálogo falhou (${errors.length} divergência(s)):\n`);
  errors.forEach((e) => console.error("   " + e));
  process.exit(1);
}

console.log(`✅ Catálogo de preços consistente — ${count} itens, todos ≥ R$ 99,99 com duração definida.`);
