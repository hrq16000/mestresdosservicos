import { statSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { buildOutput } from "./build-output.mjs";

// Validate the authoritative SSR artifact, never source files or stale dist.
const { outputPath, client, server } = buildOutput();
const errors = [];
function nonemptyFile(path) {
  try {
    const stat = statSync(path);
    if (!stat.isFile() || stat.size === 0) throw new Error("empty or not a file");
    return true;
  } catch {
    errors.push(`Arquivo ausente ou vazio: ${path}`);
    return false;
  }
}

nonemptyFile(join(server, "index.mjs"));
const sitemap = join(client, "sitemap-index.xml");
if (nonemptyFile(sitemap) && !/<sitemapindex\b/i.test(readFileSync(sitemap, "utf8"))) {
  errors.push(`Índice de sitemaps inválido: ${sitemap}`);
}
nonemptyFile(join(client, "robots.txt"));
const assets = join(client, "assets");
try {
  const scripts = readdirSync(assets).filter((file) => file.endsWith(".js"));
  if (!scripts.length) errors.push(`Nenhum bundle JS em ${assets}`);
  scripts.forEach((file) => nonemptyFile(join(assets, file)));
} catch {
  errors.push(`Diretório de assets ausente: ${assets}`);
}

if (errors.length) {
  errors.forEach((error) => console.error(error));
  process.exitCode = 1;
} else {
  console.log(`Artefatos SSR e sitemap verificados em ${outputPath}. Validação HTML/SEO das rotas permanece obrigatória.`);
}
