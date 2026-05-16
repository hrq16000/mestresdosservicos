import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE = "https://www.mestredosservicos.com.br";

const SERVICOS = ["marido-de-aluguel", "eletrica", "hidraulica", "montagem-moveis", "pintura"];
const BAIRROS = [
  ["centro","curitiba"],["batel","curitiba"],["agua-verde","curitiba"],["bigorrilho","curitiba"],
  ["boa-vista","curitiba"],["cabral","curitiba"],["juveve","curitiba"],["portao","curitiba"],
  ["santa-felicidade","curitiba"],["ecoville","curitiba"],["alto-da-gloria","curitiba"],["cristo-rei","curitiba"],
];

const today = new Date().toISOString().slice(0, 10);
const urls: string[] = [];
for (const s of SERVICOS) {
  for (const [b, c] of BAIRROS) urls.push(`${BASE}/tecnicos/${s}/${b}-${c}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`).join("\n")}
</urlset>
`;
writeFileSync(resolve("public/sitemap-tecnicos-bairros.xml"), xml);
console.log(`sitemap-tecnicos-bairros.xml written (${urls.length} urls)`);
