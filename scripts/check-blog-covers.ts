#!/usr/bin/env bun
/**
 * Verifica todas as capas referenciadas em src/data/blogArticles.ts:
 * - Local (/blog/...): checa existência no filesystem em public/.
 * - Remota (http...): checa HEAD/GET status.
 * Sai com código 1 se houver alguma falha (CI-friendly).
 */
import fs from "node:fs/promises";
import path from "node:path";

const FILE = "src/data/blogArticles.ts";

async function main() {
  const src = await fs.readFile(FILE, "utf8");
  const re = /cover:\s*"([^"]+)"/g;
  const covers = [...src.matchAll(re)].map((m) => m[1]);
  const unique = Array.from(new Set(covers));
  let ok = 0, fail = 0;
  const failed: { url: string; reason: string }[] = [];

  for (const url of unique) {
    if (url.startsWith("/")) {
      const p = path.join("public", url.replace(/^\//, ""));
      try {
        const st = await fs.stat(p);
        if (st.size < 200) throw new Error(`tamanho suspeito: ${st.size}b`);
        ok++;
      } catch (e) {
        fail++;
        failed.push({ url, reason: (e as Error).message });
      }
    } else {
      try {
        const r = await fetch(url, { method: "HEAD" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        ok++;
      } catch (e) {
        fail++;
        failed.push({ url, reason: (e as Error).message });
      }
    }
  }

  console.log(`\nResumo: ${ok}/${unique.length} OK, ${fail} falhas.`);
  if (failed.length) {
    console.log("\nFalhas:");
    for (const f of failed) console.log(`  ✗ ${f.url} — ${f.reason}`);
    process.exit(1);
  }
  console.log("✓ Todas as capas válidas. Fallback de runtime garantido por src/components/BlogCover.tsx.");
}

main().catch((e) => { console.error(e); process.exit(1); });