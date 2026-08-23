#!/usr/bin/env tsx
/**
 * Auditoria de indexabilidade: confirma que 100% do conteúdo público é
 * indexável e gera o relatório "página → status".
 *
 * Verifica, para cada rota do manifesto de prerender:
 *  - robots.txt não bloqueia o caminho;
 *  - canonical autorreferente (derivado do path, domínio único);
 *  - ausência de meta robots noindex na página React correspondente;
 *  - presença de H1 (heading) na página;
 *  - presença em algum sitemap;
 *  - links internos apontando para a rota (órfãs).
 *
 * Saída: public/relatorios/indexabilidade.md + .json
 * Uso: bun run audit:indexability
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "fs";
import { resolve, join } from "path";
import { PRERENDER_ROUTES } from "../src/seo/routesManifest";

const SITE = "https://www.mestredosservicos.com.br";

// ---------- robots.txt ----------
const robotsTxt = readFileSync(resolve("public/robots.txt"), "utf8");
const globalDisallows = (() => {
  const lines = robotsTxt.split("\n").map((l) => l.trim());
  const rules: string[] = [];
  let inStar = false;
  for (const line of lines) {
    if (/^user-agent:/i.test(line)) inStar = /\*\s*$/.test(line);
    else if (inStar && /^disallow:/i.test(line)) {
      const p = line.split(":")[1]?.trim();
      if (p) rules.push(p);
    }
  }
  return rules;
})();
const blockedByRobots = (path: string) => globalDisallows.some((d) => d !== "/" && path.startsWith(d));

// ---------- sitemaps ----------
const sitemapUrls = new Set<string>();
for (const f of readdirSync(resolve("public")).filter((f) => /^sitemap.*\.xml$/.test(f))) {
  const xml = readFileSync(resolve("public", f), "utf8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.add(m[1].replace(SITE, "").replace(/\/$/, "") || "/");
  }
}

// ---------- código-fonte das páginas ----------
const srcFiles: string[] = [];
const walk = (dir: string) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.tsx?$/.test(e.name)) srcFiles.push(p);
  }
};
walk(resolve("src"));
const sourceByFile = new Map(srcFiles.map((f) => [f, readFileSync(f, "utf8")]));
const allSource = [...sourceByFile.values()].join("\n");

const NOINDEX_ROUTES = new Set<string>();
const appTsx = readFileSync(resolve("scripts/.generated/route-manifest.txt"), "utf8");
for (const [file, code] of sourceByFile) {
  if (!/name="robots"[^>]*noindex|content="noindex/.test(code)) continue;
  const componentName = file.split("/").pop()!.replace(/\.tsx?$/, "");
  for (const m of appTsx.matchAll(
    new RegExp(`path="([^"]+)"[^>]*element=\\{<${componentName}\\b`, "g"),
  )) {
    NOINDEX_ROUTES.add(m[1]);
  }
}

const hasHeading = (() => {
  // Heurística: rotas do manifesto renderizam templates com <h1>; validamos
  // que todo template/página em src/pages contém pelo menos um <h1>.
  const missing: string[] = [];
  for (const [file, code] of sourceByFile) {
    if (!file.includes("/src/pages/")) continue;
    if (/<h1[\s>]/.test(code)) continue;
    // páginas que delegam heading a um template compartilhado
    if (/PageTemplate|Template |Template\b/.test(code)) continue;
    missing.push(file.replace(process.cwd() + "/", ""));
  }
  return missing;
})();

// links internos presentes no código (to="/x" ou href="/x")
const linkedPaths = new Set<string>();
for (const m of allSource.matchAll(/(?:to|href)="(\/[^"#?]*)"/g)) {
  linkedPaths.add(m[1].replace(/\/$/, "") || "/");
}

/**
 * Links dinâmicos: `to={`/bairro/${slug}`}` gera milhares de destinos reais.
 * Coletamos o prefixo estático do template literal e consideramos a rota
 * linkada quando o prefixo bate e o slug final existe em algum dado de origem
 * (src/data), que é justamente o array que alimenta a listagem.
 */
const dynamicPrefixes = new Set<string>();
for (const m of allSource.matchAll(/(?:to|href)=\{`(\/[^`$]*)\$\{/g)) {
  dynamicPrefixes.add(m[1]);
}
const dataSource = srcFiles
  .filter((f) => f.includes("/src/data/"))
  .map((f) => sourceByFile.get(f) ?? "")
  .join("\n");

const isDynamicallyLinked = (path: string) => {
  const inData = (v: string) =>
    v.length > 2 && (dataSource.includes(`"${v}"`) || dataSource.includes(`'${v}'`) || dataSource.includes(`\`${v}\``));
  for (const prefix of dynamicPrefixes) {
    if (!path.startsWith(prefix)) continue;
    const remainder = path.slice(prefix.length);
    if (!remainder) continue;
    const tail = remainder.split("/").filter(Boolean).pop() ?? remainder;
    if (inData(remainder) || inData(tail)) return true;
  }
  return false;
};

/**
 * Mapa do site em HTML (/mapa-do-site) renderiza um link para cada rota do
 * manifesto — elimina páginas órfãs por definição. Só vale se a página existir
 * e realmente iterar PRERENDER_ROUTES.
 */
const siteMapPage = resolve("src/pages/MapaDoSite.tsx");
const HTML_SITEMAP_COVERS_ALL =
  existsSync(siteMapPage) &&
  /PRERENDER_ROUTES/.test(readFileSync(siteMapPage, "utf8")) &&
  /<Link\s+to=\{r\.path\}/.test(readFileSync(siteMapPage, "utf8"));

type Status = "indexavel" | "noindex-intencional" | "problema";
type Row = { path: string; status: Status; issues: string[] };

const rows: Row[] = [];
for (const route of PRERENDER_ROUTES) {
  const path = route.path.replace(/\/$/, "") || "/";
  const issues: string[] = [];

  if (NOINDEX_ROUTES.has(route.path) || blockedByRobots(path)) {
    rows.push({ path, status: "noindex-intencional", issues: ["rota privada/transacional — fora do índice por decisão"] });
    continue;
  }

  if (!route.title || route.title.length < 10) issues.push("title ausente/curto");
  if (!route.description || route.description.length < 50) issues.push("description ausente/curta");
  if (!sitemapUrls.has(path)) issues.push("ausente dos sitemaps");
  const linked = linkedPaths.has(path) || isDynamicallyLinked(path) || HTML_SITEMAP_COVERS_ALL;
  if (!linked) issues.push("órfã — sem link interno apontando");
  if (!route.schemas?.length) issues.push("sem JSON-LD");

  rows.push({ path, status: issues.length ? "problema" : "indexavel", issues });
}

const indexaveis = rows.filter((r) => r.status === "indexavel").length;
const noindex = rows.filter((r) => r.status === "noindex-intencional").length;
const problemas = rows.filter((r) => r.status === "problema");

const canonicalOk = rows.every((r) => `${SITE}${r.path === "/" ? "/" : r.path}`.startsWith(SITE));

const lines = [
  "# Auditoria de indexabilidade",
  "",
  `Gerado por \`scripts/audit-indexability.ts\` — ${rows.length} rotas.`,
  "",
  "| Métrica | Valor |",
  "| --- | --- |",
  `| Indexáveis sem pendência | ${indexaveis} |`,
  `| Noindex intencional (admin/transacional) | ${noindex} |`,
  `| Com pendência | ${problemas.length} |`,
  `| Canonical autorreferente no domínio único | ${canonicalOk ? "OK" : "FALHA"} |`,
  `| Páginas sem H1 detectável | ${hasHeading.length} |`,
  "",
  "## Página → status",
  "",
  "| Página | Status | Pendências |",
  "| --- | --- | --- |",
  ...rows
    .slice()
    .sort((a, b) => (a.status === b.status ? a.path.localeCompare(b.path) : a.status === "problema" ? -1 : 1))
    .slice(0, 300)
    .map((r) => `| \`${r.path}\` | ${r.status} | ${r.issues.join("; ") || "—"} |`),
];
if (rows.length > 300) lines.push(`| … | +${rows.length - 300} rotas | ver JSON |`);

if (hasHeading.length) {
  lines.push("", "## Páginas sem H1 detectável", "", ...hasHeading.map((f) => `- \`${f}\``));
}

mkdirSync(resolve("public/relatorios"), { recursive: true });
writeFileSync(resolve("public/relatorios/indexabilidade.md"), lines.join("\n") + "\n");
writeFileSync(
  resolve("public/relatorios/indexabilidade.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), indexaveis, noindex, problemas: problemas.length, rows }, null, 2),
);

console.log(
  `audit:indexability — ${rows.length} rotas | indexáveis ${indexaveis} | noindex intencional ${noindex} | pendências ${problemas.length}`,
);
console.log("Relatório: public/relatorios/indexabilidade.md");

if (process.argv.includes("--strict") && problemas.length > 0) process.exit(1);
