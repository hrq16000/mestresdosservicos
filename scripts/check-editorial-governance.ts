/**
 * Gate editorial fail-closed (Rodada 3O).
 * Valida o registro em src/data/editorialRegistry.ts contra os arquivos reais.
 */
import fs from "node:fs";
import path from "node:path";
import { EDITORIAL_REGISTRY, MAX_INDEXABLE_GUIDES } from "../src/data/editorialRegistry";

const errors: string[] = [];
const read = (p: string) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");

const SOFTWARE_NAMES = [
  "autocad", "revit", "lumion", "solidworks", "photoshop", "premiere",
  "sketchup", "3ds max", "blender", "office", "windows 11",
];
const PERF_PROMISES = [
  "garantimos desempenho", "garantia de desempenho", "fps garantido",
  "desempenho garantido", "sem travar nunca", "100% de compatibilidade",
];

const indexable = EDITORIAL_REGISTRY.filter((e) => e.status === "indexable");
if (indexable.length > MAX_INDEXABLE_GUIDES) {
  errors.push(`Mais de ${MAX_INDEXABLE_GUIDES} guias indexáveis registrados (${indexable.length}).`);
}

const appTsx = read("scripts/.generated/route-manifest.txt");
const sitemap = read("public/sitemap-services.xml");
const today = new Date().toISOString().slice(0, 10);

for (const e of indexable) {
  const src = read(e.file);
  if (!src) { errors.push(`${e.slug}: arquivo ${e.file} não encontrado.`); continue; }

  if (!appTsx.includes(`path="${e.slug}"`)) errors.push(`${e.slug}: rota ausente em scripts/.generated/route-manifest.txt.`);
  if (!src.includes(e.canonical)) errors.push(`${e.slug}: canonical ausente na página.`);
  if (!sitemap.includes(e.canonical)) errors.push(`${e.slug}: canonical ausente no sitemap.`);
  if (e.reviewedAt > today) errors.push(`${e.slug}: reviewedAt no futuro (${e.reviewedAt}).`);
  if (!e.author.trim()) errors.push(`${e.slug}: autor institucional ausente.`);

  // Destinos comerciais
  for (const target of [e.commercialTarget, ...e.secondaryTargets]) {
    if (!src.includes(`"${target}"`)) errors.push(`${e.slug}: link de saída ausente para ${target}.`);
  }

  // Links de entrada
  if (e.entryLinks.length < 2) errors.push(`${e.slug}: menos de 2 links de entrada registrados.`);
  for (const entry of e.entryLinks) {
    if (!read(entry).includes(e.slug)) errors.push(`${e.slug}: link de entrada ausente em ${entry}.`);
  }

  // Marcação estrutural
  if (!/BreadcrumbList/.test(src)) errors.push(`${e.slug}: BreadcrumbList JSON-LD ausente.`);
  if (!/(BlogPosting|Article)/.test(src)) errors.push(`${e.slug}: Article/BlogPosting JSON-LD ausente.`);
  for (const forbidden of ["\"Service\"", "\"Product\"", "\"Offer\"", "\"HowTo\"", "aggregateRating"]) {
    if (src.includes(forbidden)) errors.push(`${e.slug}: JSON-LD proibido para artigo (${forbidden}).`);
  }

  // Nomes de software em slug / title / H1
  const title = /<title>([\s\S]*?)<\/title>/.exec(src)?.[1] ?? "";
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(src)?.[1] ?? "";
  const surface = `${e.slug} ${title} ${h1}`.toLowerCase();
  for (const name of SOFTWARE_NAMES) {
    if (surface.includes(name)) errors.push(`${e.slug}: nome de software "${name}" em slug/title/H1.`);
  }
  if (!h1.trim()) errors.push(`${e.slug}: H1 ausente.`);

  // Promessas de desempenho
  const lower = src.toLowerCase();
  for (const promise of PERF_PROMISES) {
    if (lower.includes(promise)) errors.push(`${e.slug}: promessa proibida "${promise}".`);
  }

  // Sem página por profissão
  if (/\/(advocacia|clinicas|contabilidade|arquitetura)\b/.test(e.slug)) {
    errors.push(`${e.slug}: rota segmentada por profissão não é permitida.`);
  }
}

// Fail-closed: nenhuma página em src/pages/guias fora do registro pode estar roteada.
const guiasDir = "src/pages/guias";
if (fs.existsSync(guiasDir)) {
  for (const f of fs.readdirSync(guiasDir)) {
    const full = path.join(guiasDir, f).replace(/\\/g, "/");
    if (!EDITORIAL_REGISTRY.some((e) => e.file === full)) {
      errors.push(`${full}: página de guia não registrada no registro editorial.`);
    }
  }
}

if (errors.length) {
  console.error("Gate editorial REPROVADO:\n" + errors.map((e) => ` - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`Gate editorial OK — ${indexable.length}/${MAX_INDEXABLE_GUIDES} guias indexáveis validados.`);
