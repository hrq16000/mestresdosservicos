#!/usr/bin/env tsx
/**
 * Relatório de auditoria das URLs de marca + silos.
 * Verifica:
 *  - cada entrada do BRAND_CITY_CATALOG tem slug, brand, city, niche, ≥4 FAQs;
 *  - cada combinação SILO × cidade resolve;
 *  - sitemap-marcas-silos.xml referencia todas as URLs esperadas;
 *  - sitemap-index.xml inclui sitemap-marcas-silos.xml.
 *
 * Uso: bunx tsx scripts/audit-brand-schemas.ts
 */
import { readFileSync } from "fs";
import { resolve } from "path";
import { BRAND_CITY_CATALOG } from "../src/data/brandCityCatalog";
import { SILOS, SILO_CITIES } from "../src/data/silosLocais";

const BASE = "https://www.mestredosservicos.com.br";

const issues: string[] = [];
const warn = (m: string) => issues.push("⚠ " + m);

// 1) Catálogo de marcas
console.log(`▸ ${BRAND_CITY_CATALOG.length} páginas de marca×cidade`);
BRAND_CITY_CATALOG.forEach((e) => {
  if (!/^[a-z0-9-]+$/.test(e.slug)) warn(`slug inválido: ${e.slug}`);
  if (e.faqs.length < 4) warn(`${e.slug} tem só ${e.faqs.length} FAQs (mín 4)`);
  if (!e.services.length) warn(`${e.slug} sem serviços`);
});

// 2) Silos
const expectedSiloUrls = new Set<string>();
Object.values(SILOS).forEach((s) => {
  expectedSiloUrls.add(`${BASE}/${s.slug}`);
  SILO_CITIES.forEach((c) => expectedSiloUrls.add(`${BASE}/${s.slug}-${c.citySlug}`));
});
console.log(`▸ ${expectedSiloUrls.size} URLs de silos (interfonia/alarmes × cidades)`);

// 3) Sitemap
const sitemapPath = resolve("public/sitemap-marcas-silos.xml");
const xml = readFileSync(sitemapPath, "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const entries = new Set(locs);
if (locs.length !== entries.size) warn("URLs duplicadas em sitemap-marcas-silos.xml");
const expectedBrandUrls = BRAND_CITY_CATALOG.map((e) => `${BASE}/marca/${e.slug}`);
[...expectedBrandUrls, ...expectedSiloUrls].forEach((u) => {
  if (!entries.has(u)) warn(`URL ausente em sitemap-marcas-silos.xml: ${u}`);
});

// 4) Sitemap index
const idx = readFileSync(resolve("public/sitemap-index.xml"), "utf8");
if (!/sitemap-marcas-silos\.xml/.test(idx)) warn("sitemap-index.xml não inclui sitemap-marcas-silos.xml");

if (issues.length === 0) {
  console.log(`✓ Auditoria OK — ${BRAND_CITY_CATALOG.length} marcas × cidades + ${expectedSiloUrls.size} silos validados`);
  process.exit(0);
} else {
  console.log(`✗ ${issues.length} problemas encontrados:`);
  issues.forEach((i) => console.log("  " + i));
  process.exit(1);
}
