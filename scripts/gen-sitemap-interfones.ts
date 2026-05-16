import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE = "https://www.mestredosservicos.com.br";

const cidades: Record<string, string[]> = {
  curitiba: ["batel","agua-verde","centro","cabral","boa-vista","bigorrilho","juveve","portao","santa-felicidade","ecoville","rebouças","alto-da-gloria"],
  "sao-jose-dos-pinhais": ["centro","afonso-pena","cidade-jardim","boneca-do-iguacu"],
  pinhais: ["centro","weissopolis","emiliano-perneta"],
  colombo: ["centro","maracana"],
  araucaria: ["centro","costeira"],
  "campo-largo": ["centro"],
};

const today = new Date().toISOString().slice(0, 10);

const urls: string[] = [`${BASE}/interfones`];
for (const [city, bairros] of Object.entries(cidades)) {
  urls.push(`${BASE}/interfones/${city}`);
  for (const b of bairros) urls.push(`${BASE}/interfones/${city}/${b}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`).join("\n")}
</urlset>
`;

writeFileSync(resolve("public/sitemap-interfones.xml"), xml);
console.log(`sitemap-interfones.xml written (${urls.length} urls)`);
