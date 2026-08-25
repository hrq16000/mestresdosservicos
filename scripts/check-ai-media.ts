#!/usr/bin/env tsx
/**
 * Gate de build — zero imagens geradas por IA e zero placeholders genéricos.
 *
 * Varre TODOS os assets de imagem do projeto (src/assets e public) e falha
 * quando encontra:
 *  - nome de arquivo com rastro de IA (ai-, ia-, midjourney, dalle, sdxl,
 *    stable-diffusion, generated, render-, mockup-, ilustracao-, ...);
 *  - nome de placeholder genérico (placeholder, lorem, dummy, sample,
 *    example, temp-, teste-, foo, untitled, imagem1, image-1, ...);
 *  - metadados EXIF/XMP com assinatura de IA no binário
 *    (Midjourney, DALL·E, Stable Diffusion, Firefly, C2PA "trainedAlgorithmicMedia").
 *
 * Uso: bun run check:ai-media
 */
import { readdirSync, readFileSync, statSync, existsSync } from "fs";
import { join, relative, resolve, basename } from "path";

const ROOTS = ["src/assets", "public"].filter((d) => existsSync(resolve(d)));
const IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif)$/i;

/** placeholder.svg é o asset padrão do template e não é usado em páginas reais. */
const ALLOWLIST = new Set(["placeholder.svg", "public/placeholder.svg", "public/blog/placeholder.svg"]);

const AI_NAME =
  /(^|[-_/])(ai|ia|genai|generated|midjourney|dall-?e|stable-?diffusion|sdxl|firefly|imagen|leonardo|render|mockup|ilustracao|ilustração|illustration)([-_.]|$)/i;
const PLACEHOLDER_NAME =
  /(^|[-_/])(placeholder|lorem|ipsum|dummy|sample|example|temp|tmp|teste|test|foo|bar|untitled|sem-?nome|imagem\d*|image-?\d*|img-?\d*)([-_.]|$)/i;
const AI_BINARY =
  /(midjourney|dall-?e|openai|stable ?diffusion|stablediffusion|automatic1111|comfyui|adobe firefly|trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia)/i;

type Violation = { file: string; reason: string; fix: string };
const violations: Violation[] = [];
let scanned = 0;

const walk = (dir: string): string[] => {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (/node_modules|\.git/.test(full)) continue;
      out.push(...walk(full));
    } else out.push(full);
  }
  return out;
};

for (const root of ROOTS) {
  for (const file of walk(resolve(root))) {
    const rel = relative(process.cwd(), file);
    if (!IMAGE_EXT.test(rel) && !rel.endsWith(".svg")) continue;
    const name = basename(rel);
    if (ALLOWLIST.has(name) || ALLOWLIST.has(rel)) continue;
    scanned += 1;

    if (AI_NAME.test(name)) {
      violations.push({
        file: rel,
        reason: "nome de arquivo com rastro de imagem gerada por IA",
        fix: "Substitua por foto real do atendimento e renomeie com serviço + cidade (ex.: eletrica-predial-curitiba.webp).",
      });
      continue;
    }
    if (PLACEHOLDER_NAME.test(name)) {
      violations.push({
        file: rel,
        reason: "nome de placeholder genérico",
        fix: "Use uma foto real e um nome descritivo (serviço + local). Placeholders não podem ir a produção.",
      });
      continue;
    }
    if (IMAGE_EXT.test(rel)) {
      // Assinaturas de IA ficam nos primeiros/últimos blocos de metadados.
      const buf = readFileSync(file);
      const head = buf.subarray(0, Math.min(buf.length, 96 * 1024)).toString("latin1");
      const tail = buf.subarray(Math.max(0, buf.length - 32 * 1024)).toString("latin1");
      const hit = AI_BINARY.exec(head) ?? AI_BINARY.exec(tail);
      if (hit) {
        violations.push({
          file: rel,
          reason: `metadados com assinatura de IA ("${hit[0]}")`,
          fix: "Remova a imagem ou substitua por foto real; rode `bun run scrub:photos` para limpar metadados de fotos autorais.",
        });
      }
    }
  }
}

if (violations.length) {
  console.error(`\ncheck:ai-media FALHOU — ${violations.length} violação(ões) de mídia:\n`);
  for (const v of violations) {
    console.error(`✖ ${v.file}`);
    console.error(`  motivo : ${v.reason}`);
    console.error(`  corrija: ${v.fix}\n`);
    console.error(`::error file=${v.file},title=check:ai-media — ${v.reason}::${v.fix}`);
  }
  process.exit(1);
}

console.log(`check:ai-media — ${scanned} imagens inspecionadas em ${ROOTS.join(", ")}: 100% mídia real, sem placeholders.`);
