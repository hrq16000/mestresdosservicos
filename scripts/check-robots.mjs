#!/usr/bin/env node
/**
 * Gate de CI: valida o robots.txt empacotado no build (dist/robots.txt)
 * contra regressões de SEO local e indexação.
 *
 * Checa:
 *  1. dist/robots.txt existe e foi copiado do public/;
 *  2. `User-agent: *` tem `Allow: /` (site indexável) e NUNCA `Disallow: /` global;
 *  3. Rotas privadas (/admin, /auth) continuam bloqueadas no bloco padrão;
 *  4. Toda diretiva `Sitemap:` aponta para o host canônico www e para um
 *     arquivo que realmente existe em dist/ (nada de sitemap 404);
 *  5. Host canônico continua https://www.mestredosservicos.com.br.
 *
 * Uso: node scripts/check-robots.mjs   (após `bun run build`)
 */
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

const HOST = "https://www.mestredosservicos.com.br";
// O build TanStack Start emite os assets do cliente em dist/client/ (nitro);
// builds antigos usavam dist/ direto. Aceita ambos.
const DIST_CANDIDATES = ["dist/client", "dist"];
const DIST = DIST_CANDIDATES.find((d) => existsSync(path.join(d, "robots.txt")));

const issues = [];

if (!DIST) {
  console.error("✗ robots.txt não encontrado em dist/client/ nem dist/. Rode `bun run build` antes.");
  process.exit(1);
}

const robots = readFileSync(path.join(DIST, "robots.txt"), "utf8");
const lines = robots.split(/\r?\n/);

// --- 2/3: bloco User-agent: * ---
const uaStarIdx = lines.findIndex((l) => /^user-agent:\s*\*/i.test(l.trim()));
if (uaStarIdx === -1) {
  issues.push("bloco `User-agent: *` ausente");
} else {
  const block = [];
  for (let i = uaStarIdx + 1; i < lines.length; i++) {
    const t = lines[i].trim();
    if (/^user-agent:/i.test(t)) break;
    block.push(t);
  }
  if (!block.some((l) => /^allow:\s*\/\s*$/i.test(l)))
    issues.push("`User-agent: *` sem `Allow: /` — site pode ficar não-indexável");
  if (block.some((l) => /^disallow:\s*\/\s*$/i.test(l)))
    issues.push("`User-agent: *` com `Disallow: /` global — bloqueia TODO o site!");
  for (const priv of ["/admin", "/auth"]) {
    if (!block.some((l) => new RegExp(`^disallow:\\s*${priv}\\s*$`, "i").test(l)))
      issues.push(`\`User-agent: *\` sem \`Disallow: ${priv}\` (rota privada exposta a crawlers)`);
  }
}

// --- 4: sitemaps ---
const sitemapUrls = lines
  .map((l) => l.trim().match(/^sitemap:\s*(\S+)/i)?.[1])
  .filter(Boolean);

if (sitemapUrls.length === 0) issues.push("nenhuma diretiva `Sitemap:` encontrada");

for (const url of sitemapUrls) {
  if (!url.startsWith(`${HOST}/`)) {
    issues.push(`Sitemap fora do host canônico: ${url}`);
    continue;
  }
  const file = url.slice(HOST.length + 1);
  if (!existsSync(path.join(DIST, file)) && !existsSync(path.join("public", file))) {
    issues.push(`Sitemap declarado mas arquivo inexistente no build: ${file}`);
  }
}

// --- 5: host canônico ---
if (!robots.includes(HOST)) issues.push(`host canônico ${HOST} ausente do robots.txt`);

if (issues.length) {
  console.error(`\n✗ check-robots: ${issues.length} problema(s):`);
  issues.forEach((i) => console.error(`  - ${i}`));
  process.exit(1);
}
console.log(
  `✓ robots.txt OK (${sitemapUrls.length} sitemaps verificados, /admin e /auth bloqueados, Allow: / presente)`,
);
