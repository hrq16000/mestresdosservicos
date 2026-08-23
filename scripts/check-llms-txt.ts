/**
 * Gate de CI: valida `public/llms.txt`.
 * - Todo link interno precisa existir no manifesto de rotas (ou em public/).
 * - Sem URLs duplicadas.
 * - Seções obrigatórias presentes.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const FILE = resolve("public/llms.txt");
const REQUIRED_SECTIONS = [
  "## Páginas principais",
  "## Cobertura e áreas",
  "## Como citar este portal",
];

const errors: string[] = [];
const content = readFileSync(FILE, "utf8");

for (const section of REQUIRED_SECTIONS) {
  if (!content.includes(section)) errors.push(`Seção obrigatória ausente: ${section}`);
}

// Fonte da verdade para 404: as rotas declaradas no router.
const appSource = readFileSync(resolve("scripts/.generated/route-manifest.txt"), "utf8");
const known = new Set(
  [...appSource.matchAll(/path="([^"]+)"/g)].map((m) => m[1].replace(/\/$/, "") || "/"),
);
const seen = new Set<string>();
const linkRe = /\]\((\/[^)\s]*)\)/g;
let match: RegExpExecArray | null;

while ((match = linkRe.exec(content))) {
  const href = match[1];
  if (seen.has(href)) errors.push(`URL duplicada em llms.txt: ${href}`);
  seen.add(href);

  // Arquivos estáticos (sitemap.xml, rss.xml, robots.txt) vivem em public/.
  if (/\.[a-z0-9]+$/i.test(href)) {
    if (!existsSync(resolve(`public${href}`))) errors.push(`Arquivo estático inexistente: ${href}`);
    continue;
  }

  const normalized = href.replace(/\/$/, "") || "/";
  if (!known.has(normalized)) errors.push(`Rota inexistente no manifesto: ${href}`);
}

if (errors.length) {
  console.error(`[check:llms-txt] ${errors.length} erro(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`[check:llms-txt] OK — ${seen.size} link(s) validado(s).`);