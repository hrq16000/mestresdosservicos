#!/usr/bin/env tsx
/**
 * Link-checker interno (status 200) + auditoria sitemap & redirects.
 *
 * Roda sobre dist/ depois do build:
 * - Lê todos *.html prerenderizados, extrai <a href="/..."> internos
 * - Foca em links bairro × serviço (rotas /local/, /eletricista-, /encanador-,
 *   /pintor-, /informatica-, /cftv-, /assistencia-tecnica-, /marca/)
 * - Verifica que cada destino existe em dist/ (i.e., 200 quando hospedado)
 * - Confere que cada destino auditado aparece em algum sitemap
 * - Aplica regras de redirects.txt (ex.: /old → /new) e falha em 404 ou
 *   redirect inesperado
 */
import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const PUBLIC = path.resolve("public");

const AUDIT_PATTERNS = [
  /^\/local\//,
  /^\/marca\//,
  /^\/(eletricista|encanador|pintor|informatica|cftv|assistencia-tecnica|marido)-/,
  /^\/(eletrica|hidraulica|pintura|informatica|cftv|assistencia-tecnica)$/,
];

function walk(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (f.endsWith(".html")) out.push(p);
  }
  return out;
}

function distRouteExists(route: string): boolean {
  const clean = route.split("#")[0].split("?")[0];
  if (clean === "/" || clean === "") return fs.existsSync(path.join(DIST, "index.html"));
  // SPA fallback: rota considerada "200" se index.html existir; mas
  // para links auditados queremos prerender real.
  const direct = path.join(DIST, clean.replace(/^\//, ""));
  if (fs.existsSync(path.join(direct, "index.html"))) return true;
  if (fs.existsSync(direct)) return true;
  return false;
}

// Sitemap union
const sitemapFiles = fs
  .readdirSync(PUBLIC)
  .filter((f) => f.startsWith("sitemap-") && f.endsWith(".xml"));
const sitemapUrls = new Set<string>();
for (const f of sitemapFiles) {
  const xml = fs.readFileSync(path.join(PUBLIC, f), "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.add(new URL(m[1]).pathname.replace(/\/$/, "") || "/");
  }
}

// redirects.txt rules: lines like "/old /new 301"
const redirects = new Map<string, string>();
const rfile = path.join(PUBLIC, "_redirects");
if (fs.existsSync(rfile)) {
  for (const line of fs.readFileSync(rfile, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const [from, to] = t.split(/\s+/);
    if (from && to) redirects.set(from, to);
  }
}

const htmlFiles = walk(DIST);
const failures: string[] = [];
const warnings: string[] = [];
const checked = new Set<string>();
let auditedCount = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const fromRoute = "/" + path.relative(DIST, file).replace(/\/?index\.html$/, "");
  for (const m of html.matchAll(/href=["'](\/[a-z0-9_\-\/.]*)["']/gi)) {
    const href = m[1].split("#")[0].split("?")[0];
    if (!href || href.endsWith(".js") || href.endsWith(".css") || href.endsWith(".jpg") || href.endsWith(".png") || href.endsWith(".svg") || href.endsWith(".ico") || href.endsWith(".webp") || href.endsWith(".xml") || href.endsWith(".txt")) continue;
    if (!AUDIT_PATTERNS.some((re) => re.test(href))) continue;
    const key = `${fromRoute} -> ${href}`;
    if (checked.has(key)) continue;
    checked.add(key);
    auditedCount++;

    // Redirect rule applied: link should not point to a redirected source
    if (redirects.has(href)) {
      failures.push(`✗ ${fromRoute}: link para ${href} é alvo de redirect → ${redirects.get(href)} (use a URL final)`);
      continue;
    }

    if (!distRouteExists(href)) {
      failures.push(`✗ ${fromRoute}: link 404 para ${href} (sem prerender em dist/)`);
      continue;
    }

    if (!sitemapUrls.has(href.replace(/\/$/, "") || "/")) {
      warnings.push(`⚠ ${fromRoute}: link ${href} válido mas ausente dos sitemaps`);
    }
  }
}

console.log(`\n=== Internal Link Check ===`);
console.log(`Arquivos HTML inspecionados: ${htmlFiles.length}`);
console.log(`Links auditados (bairro × serviço × marca): ${auditedCount}`);
console.log(`URLs em sitemaps: ${sitemapUrls.size}`);
console.log(`Regras de redirect: ${redirects.size}`);

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.slice(0, 20).forEach((w) => console.log(w));
  if (warnings.length > 20) console.log(`  ... e mais ${warnings.length - 20}`);
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} falha(s):`);
  failures.slice(0, 50).forEach((f) => console.error(f));
  process.exit(1);
}
console.log("\n✓ OK: todos os links bairro × serviço retornam 200 e respeitam redirects.\n");
