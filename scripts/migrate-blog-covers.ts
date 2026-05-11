#!/usr/bin/env bun
/**
 * Migra capas remotas (Unsplash) do blog para WebP local em public/blog/covers/<slug>.webp
 * e reescreve src/data/blogArticles.ts substituindo a URL.
 * Para covers já locais (/blog/...) ignora.
 * Para covers que falharem o download, deixa um marcador no console para gerar via IA.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const FILE = "src/data/blogArticles.ts";
const OUT_DIR = "public/blog/covers";

async function main() {
  const src = await fs.readFile(FILE, "utf8");
  await fs.mkdir(OUT_DIR, { recursive: true });

  // Parse pares (slug, cover) por ordem de aparição.
  const slugRe = /slug:\s*"([^"]+)"/g;
  const coverRe = /cover:\s*"([^"]+)"/g;
  const slugs: { slug: string; idx: number }[] = [];
  const covers: { url: string; idx: number; raw: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = slugRe.exec(src))) slugs.push({ slug: m[1], idx: m.index });
  while ((m = coverRe.exec(src))) covers.push({ url: m[1], idx: m.index, raw: m[0] });

  // Para cada cover, encontra o último slug antes dele.
  let updated = src;
  const failed: string[] = [];
  let migrated = 0;
  for (const c of covers) {
    if (!/^https?:\/\//.test(c.url)) continue;
    const owner = [...slugs].reverse().find((s) => s.idx < c.idx);
    if (!owner) continue;
    const outName = `${owner.slug}.webp`;
    const outPath = path.join(OUT_DIR, outName);
    const publicUrl = `/blog/covers/${outName}`;
    try {
      // Se já existe, não rebaixa.
      const exists = await fs.stat(outPath).then(() => true).catch(() => false);
      if (!exists) {
        const fetchUrl = c.url + (c.url.includes("?") ? "&" : "?") + "w=1600&q=80&auto=format&fit=crop";
        const res = await fetch(fetchUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = Buffer.from(await res.arrayBuffer());
        await sharp(buf).resize(1200, 800, { fit: "cover" }).webp({ quality: 82 }).toFile(outPath);
        console.log(`✓ ${owner.slug} → ${publicUrl}`);
      } else {
        console.log(`= ${owner.slug} (já migrada)`);
      }
      const replacement = `cover: "${publicUrl}"`;
      updated = updated.replace(c.raw, replacement);
      migrated++;
    } catch (err) {
      console.warn(`✗ Falha em ${owner.slug}: ${(err as Error).message}`);
      failed.push(owner.slug);
    }
  }

  await fs.writeFile(FILE, updated, "utf8");
  console.log(`\nResumo: ${migrated} migradas, ${failed.length} falharam.`);
  if (failed.length) {
    console.log("Falharam (gerar com IA):", failed.join(", "));
  }
}

main().catch((e) => { console.error(e); process.exit(1); });