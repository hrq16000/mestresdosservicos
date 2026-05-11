import fs from "node:fs";
import path from "node:path";
import { BAIRRO_SERVICOS } from "../src/data/bairroServicos";

const SITE = "https://www.mestredosservicos.com.br";
const ROOT = path.resolve(process.cwd(), "public");
const SNAP_DIR = path.resolve(process.cwd(), ".lovable");
const TODAY = new Date().toISOString().slice(0, 10);

function buildXml(paths: string[], priority = "0.7") {
  const urls = paths
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

const paths = BAIRRO_SERVICOS.map((e) => e.path).sort();
console.log(`Generating sitemap-neighborhoods.xml with ${paths.length} URLs`);

const target = path.join(ROOT, "sitemap-neighborhoods.xml");
const xml = buildXml(paths);
fs.writeFileSync(target, xml);
console.log(`Wrote ${target}`);

// Snapshot for diffing (used by edge function as fallback / local CI)
if (!fs.existsSync(SNAP_DIR)) fs.mkdirSync(SNAP_DIR, { recursive: true });
const snapPath = path.join(SNAP_DIR, "sitemap-bairros-snapshot.json");
let prev: string[] = [];
if (fs.existsSync(snapPath)) {
  try {
    prev = JSON.parse(fs.readFileSync(snapPath, "utf8"));
  } catch {
    prev = [];
  }
}
const prevSet = new Set(prev);
const newOnes = paths.filter((p) => !prevSet.has(p));
console.log(`New URLs since last run: ${newOnes.length}`);
if (newOnes.length) console.log(newOnes.slice(0, 20).join("\n"));
fs.writeFileSync(snapPath, JSON.stringify(paths, null, 2));

// Bump lastmod entry in sitemap-index.xml for neighborhoods.
const idxPath = path.join(ROOT, "sitemap-index.xml");
if (fs.existsSync(idxPath)) {
  let idx = fs.readFileSync(idxPath, "utf8");
  idx = idx.replace(
    /(<sitemap><loc>[^<]*sitemap-neighborhoods\.xml<\/loc><lastmod>)[^<]+(<\/lastmod><\/sitemap>)/,
    `$1${TODAY}$2`,
  );
  fs.writeFileSync(idxPath, idx);
  console.log("Updated sitemap-index.xml lastmod");
}