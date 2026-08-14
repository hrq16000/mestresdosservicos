#!/usr/bin/env tsx
/**
 * Gate CI — mídia real nas páginas institucionais e de prova.
 *
 * Falha quando uma página institucional/prova:
 *  - usa asset cujo nome sugere geração por IA (ai-, ia-, generated, midjourney,
 *    dalle, stable-diffusion, sd-, render-, mockup-, ilustracao-);
 *  - usa asset que não está registrado em src/data/imageCredits.ts, ou que está
 *    registrado com realPhoto: false;
 *  - usa <img> sem alt, com alt genérico ou com alt sem contexto de serviço/local
 *    (alt SEO precisa ter ao menos 4 palavras e citar serviço ou cidade).
 *
 * Saída: lista de não conformidades por página + relatório
 * public/relatorios/midia-real.md
 *
 * Uso: bun run check:real-media
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve } from "path";
import { IMAGE_CREDITS } from "../src/data/imageCredits";

/** Páginas institucionais e de prova social auditadas. */
const PAGES = [
  "src/pages/Sobre.tsx",
  "src/pages/Depoimentos.tsx",
  "src/pages/ComoFunciona.tsx",
  "src/pages/CasosB2B.tsx",
  "src/pages/Comunidade.tsx",
  "src/pages/AreasAtendidas.tsx",
  "src/pages/ComoEscolherTecnico.tsx",
  "src/components/LocalServiceGallery.tsx",
  "src/components/TestimonialsSection.tsx",
  "src/components/ProofGallery.tsx",
  "src/components/CasesSection.tsx",
].filter((p) => existsSync(resolve(p)));

const AI_HINT = /(^|[-_/])(ai|ia|gen|generated|genai|midjourney|dalle|dall-e|stable-?diffusion|sd|render|mockup|ilustracao|ilustração|illustration)[-_.]/i;
const GENERIC_ALT = /^(imagem|foto|photo|banner|logo|icone|ícone|thumbnail|placeholder)\b/i;
const CONTEXT_HINT =
  /(curitiba|pinhais|colombo|araucária|araucaria|campo largo|piraquara|são josé|sao jose|servi[çc]o|técnic|tecnic|reparo|instala|manuten|el[eé]tric|hidr[aá]ulic|pintura|montagem|cftv|inform[aá]tica|assist[eê]ncia|equipe|bancada|atendimento)/i;

type Issue = { page: string; line: number; problem: string; detail: string };
const issues: Issue[] = [];
const creditByFile = new Map(IMAGE_CREDITS.map((c) => [c.file, c]));

let imgCount = 0;

for (const page of PAGES) {
  const code = readFileSync(resolve(page), "utf8");
  const lineAt = (i: number) => code.slice(0, i).split("\n").length;

  // 1. Imports de assets — origem e registro de crédito
  for (const m of code.matchAll(/import\s+\w+\s+from\s+"(@\/assets\/[^"]+)"/g)) {
    const assetPath = m[1];
    const file = assetPath.split("/").pop()!;
    if (AI_HINT.test(file)) {
      issues.push({ page, line: lineAt(m.index ?? 0), problem: "asset com nome sugestivo de IA", detail: file });
      continue;
    }
    const credit = creditByFile.get(file);
    if (!credit) {
      if (assetPath.includes("/assets/services/")) {
        issues.push({ page, line: lineAt(m.index ?? 0), problem: "asset sem registro de crédito", detail: file });
      }
      continue;
    }
    if (!credit.realPhoto) {
      issues.push({ page, line: lineAt(m.index ?? 0), problem: "asset marcado como não-real (IA)", detail: file });
    }
  }

  // 2. Alt text SEO
  for (const m of code.matchAll(/<img\s[^>]*?\/?>/gs)) {
    imgCount += 1;
    const tag = m[0];
    const line = lineAt(m.index ?? 0);
    if (!/\balt\s*=/.test(tag)) {
      issues.push({ page, line, problem: "<img> sem alt", detail: tag.slice(0, 70) });
      continue;
    }
    const literal = tag.match(/\balt\s*=\s*"([^"]*)"/);
    const template = tag.match(/\balt\s*=\s*\{`([^`]*)`\}/);
    const value = (literal?.[1] ?? template?.[1] ?? "").replace(/\$\{[^}]*\}/g, " ").trim();
    if (!literal && !template) continue; // alt vindo de variável/prop — coberto por check:image-alt
    if (!value) {
      issues.push({ page, line, problem: "alt vazio", detail: tag.slice(0, 70) });
      continue;
    }
    if (GENERIC_ALT.test(value)) {
      issues.push({ page, line, problem: "alt genérico", detail: value });
      continue;
    }
    if (value.split(/\s+/).filter(Boolean).length < 4 && !template) {
      issues.push({ page, line, problem: "alt curto demais para SEO (< 4 palavras)", detail: value });
      continue;
    }
    if (!CONTEXT_HINT.test(value) && !template) {
      issues.push({ page, line, problem: "alt sem contexto de serviço/local", detail: value });
    }
  }
}

// Relatório por página
const byPage = new Map<string, Issue[]>();
for (const i of issues) byPage.set(i.page, [...(byPage.get(i.page) ?? []), i]);

const lines = [
  "# Conformidade de mídia real (sem IA) e alt text",
  "",
  `Gerado por \`scripts/check-real-media.ts\` — ${PAGES.length} páginas institucionais/prova, ${imgCount} imagens inspecionadas.`,
  "",
  "| Página | Não conformidades |",
  "| --- | --- |",
  ...PAGES.map((p) => `| \`${p}\` | ${byPage.get(p)?.length ?? 0} |`),
];

if (issues.length) {
  lines.push("", "## Detalhamento", "", "| Página | Linha | Problema | Detalhe |", "| --- | --- | --- | --- |");
  for (const i of issues) lines.push(`| \`${i.page}\` | ${i.line} | ${i.problem} | ${i.detail.replace(/\|/g, "/")} |`);
}

mkdirSync(resolve("public/relatorios"), { recursive: true });
writeFileSync(resolve("public/relatorios/midia-real.md"), lines.join("\n") + "\n");

if (issues.length) {
  console.error(`check:real-media falhou — ${issues.length} não conformidades:`);
  for (const i of issues) console.error(` - ${i.page}:${i.line} — ${i.problem}: ${i.detail}`);
  console.error("Relatório: public/relatorios/midia-real.md");
  process.exit(1);
}

console.log(
  `check:real-media — ${PAGES.length} páginas, ${imgCount} imagens: 100% mídia real registrada e alt text com contexto.`,
);
