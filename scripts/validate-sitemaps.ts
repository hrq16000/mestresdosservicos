#!/usr/bin/env tsx
/**
 * Validates sitemap XMLs against the prerender manifest.
 * - Cross-checks <loc> URLs vs PRERENDER_ROUTES
 * - Detects duplicates within and across sitemaps
 * - Flags URLs blocked by robots.txt patterns
 * - Reports counts per sitemap (locations / neighborhoods focus = 72+ pages)
 */
import fs from "node:fs";
import path from "node:path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

const SITE = "https://www.mestredosservicos.com.br";
/** Remove o host (com ou sem www) para comparar caminhos entre fontes. */
const stripHost = (u: string) => u.replace(/^https?:\/\/(www\.)?[^/]+/i, "") || "/";
const ROOT = path.resolve(process.cwd(), "public");

function readLocs(file: string): string[] {
  const xml = fs.readFileSync(path.join(ROOT, file), "utf8");
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
}

// A fonte da verdade é o sitemap-index: todo sitemap listado nele é validado.
const indexXml = fs.readFileSync(path.join(ROOT, "sitemap-index.xml"), "utf8");
const indexed = Array.from(indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) =>
  stripHost(m[1].trim()).replace(/^\//, ""),
);

const missingFiles = indexed.filter((f) => !fs.existsSync(path.join(ROOT, f)));
const onDisk = fs
  .readdirSync(ROOT)
  // sitemap.xml é uma cópia do índice (URL já submetida ao Search Console)
  .filter((f) => /^sitemap.*\.xml$/.test(f) && f !== "sitemap-index.xml" && f !== "sitemap.xml");
const notIndexed = onDisk.filter((f) => !indexed.includes(f));

const sitemaps = indexed.filter((f) => fs.existsSync(path.join(ROOT, f)));

const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
const disallows = robots
  .split("\n")
  .filter((l) => /^Disallow:/i.test(l))
  .map((l) => l.replace(/^Disallow:\s*/i, "").trim())
  .filter(Boolean);

const manifestPaths = new Set(PRERENDER_ROUTES.map((r) => r.path));
const allUrls = new Map<string, string[]>(); // url -> sitemaps it appears in
let totalLocs = 0;

console.log("\n=== Sitemap Validation ===\n");

for (const f of sitemaps) {
  const locs = readLocs(f);
  totalLocs += locs.length;
  const dupInFile = locs.filter((u, i) => locs.indexOf(u) !== i);
  console.log(`${f}: ${locs.length} URLs${dupInFile.length ? `  ⚠ ${dupInFile.length} duplicate(s)` : ""}`);
  for (const u of locs) {
    if (!allUrls.has(u)) allUrls.set(u, []);
    allUrls.get(u)!.push(f);
  }
}

console.log(`\nTotal <loc> entries: ${totalLocs}`);
console.log(`Unique URLs: ${allUrls.size}`);
console.log(`Manifest routes: ${PRERENDER_ROUTES.length}\n`);

// Cross-sitemap duplicates
const crossDup = Array.from(allUrls.entries()).filter(([, files]) => files.length > 1);
if (crossDup.length) {
  console.log(`⚠ ${crossDup.length} URL(s) appear in multiple sitemaps (first 10):`);
  for (const [u, files] of crossDup.slice(0, 10)) console.log(`  ${u}\n     in: ${files.join(", ")}`);
}

// Robots blocked
const blocked = Array.from(allUrls.keys()).filter((u) => {
  const p = stripHost(u);
  return disallows.some((d) => d && p.startsWith(d));
});
if (blocked.length) {
  console.log(`\n✗ ${blocked.length} sitemap URL(s) blocked by robots.txt:`);
  blocked.slice(0, 20).forEach((u) => console.log(`  ${u}`));
}

// Manifest pages missing from sitemaps
const sitemapPaths = new Set(Array.from(allUrls.keys()).map(stripHost));
const manifestMissing = Array.from(manifestPaths).filter((p) => !sitemapPaths.has(p));
if (manifestMissing.length) {
  console.log(`\n⚠ ${manifestMissing.length} manifest route(s) NOT in any sitemap (first 15):`);
  manifestMissing.slice(0, 15).forEach((p) => console.log(`  ${p}`));
}

// Local pages focus (≈72): locations + neighborhoods sitemaps
const local = new Set([...readLocs("sitemap-locations.xml"), ...readLocs("sitemap-neighborhoods.xml")]);
console.log(`\nLocal pages (locations + neighborhoods): ${local.size} unique URLs`);

// Host inconsistente (apex vs www) dentro dos sitemaps
const wrongHost = Array.from(allUrls.keys()).filter((u) => !u.startsWith(SITE));
if (wrongHost.length) {
  console.log(`\n✗ ${wrongHost.length} URL(s) com host fora de ${SITE} (primeiras 10):`);
  wrongHost.slice(0, 10).forEach((u) => console.log(`  ${u}`));
}

if (missingFiles.length) {
  console.log(`\n✗ ${missingFiles.length} sitemap(s) listados no index mas ausentes em public/:`);
  missingFiles.forEach((f) => console.log(`  ${f}`));
}
if (notIndexed.length) {
  console.log(`\n✗ ${notIndexed.length} sitemap(s) em public/ fora do sitemap-index.xml:`);
  notIndexed.forEach((f) => console.log(`  ${f}`));
}

// robots.txt deve apontar o index (e não ficar desatualizado listando parciais)
const robotsSitemaps = Array.from(robots.matchAll(/^Sitemap:\s*(\S+)/gim)).map((m) =>
  stripHost(m[1]).replace(/^\//, ""),
);
const robotsMissing = robotsSitemaps.filter((f) => !fs.existsSync(path.join(ROOT, f)));
if (robotsMissing.length) {
  console.log(`\n✗ robots.txt aponta ${robotsMissing.length} sitemap(s) inexistente(s): ${robotsMissing.join(", ")}`);
}
if (!robotsSitemaps.includes("sitemap-index.xml")) {
  console.log("\n✗ robots.txt não referencia sitemap-index.xml");
}

const errors =
  blocked.length +
  wrongHost.length +
  missingFiles.length +
  notIndexed.length +
  robotsMissing.length +
  (robotsSitemaps.includes("sitemap-index.xml") ? 0 : 1);
console.log(`\n${errors === 0 ? "✓ No blocking issues" : `✗ ${errors} blocking issue(s)`}\n`);
process.exit(errors > 0 ? 1 : 0);
