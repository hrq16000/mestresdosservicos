#!/usr/bin/env node
/** Valida o catálogo executado, inclusive tarifas derivadas do motor. */
import { SERVICE_PRICE_CATALOG, isInstallationRate } from "../src/config/servicePriceCatalog.ts";
import { INSTALLATION_PRICING, estimateInstallation, formatInstallationCents } from "../src/lib/installationQuote.ts";
const errors = [], seen = new Set();
const money = cents => formatInstallationCents(cents).replace(/\u00a0/g," ");
const expected = {
  "marido-de-aluguel.servico-rapido": money(estimateInstallation({ mode: "time", minutes: 20 }).cents),
  "marido-de-aluguel.hora-tecnica": money(estimateInstallation({ mode: "time", minutes: 60 }).cents),
  "marido-de-aluguel.prateleira": money(INSTALLATION_PRICING.masonryHoleCents) + "/furo",
};
for (const { key, item, price, duration } of SERVICE_PRICE_CATALOG) {
  if (!key || seen.has(key)) errors.push("Chave ausente/duplicada: " + key);
  seen.add(key);
  if (!item?.trim()) errors.push(key + ": item vazio");
  if (!duration?.trim()) errors.push(key + ": duração ausente");
  // "unidade" cobre adicionais por peça (ex.: gaveta R$ 50,00/unidade), que nunca são
  // vendidos sozinhos e por isso ficam abaixo do mínimo/visita. Briefing 31/12/2026.
  const match = /^R\$ (\d{1,3}(?:\.\d{3})*,\d{2})(?:\/(m²|m|h|furo|unidade))?$/.exec(price);
  if (!match) { errors.push(key + ": preço fora do formato oficial: " + price); continue; }
  const num = Number(match[1].replace(/\./g,"").replace(",","."));
  if (!match[2] && num < 99.99) errors.push(key + ": abaixo da taxa mínima de R$ 99,99");
  if (match[2] === "furo" && key !== "marido-de-aluguel.prateleira") errors.push(key + ": tarifa por furo não autorizada");
  if (isInstallationRate(key) && price !== expected[key]) errors.push(key + ": divergência do motor");
}
for (const key of Object.keys(expected)) if (!seen.has(key)) errors.push(key + ": tarifa obrigatória ausente");
if (!seen.size) errors.push("Catálogo vazio");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Catálogo de preços consistente — " + seen.size + " itens, tarifas unitárias e duração verificadas.");
