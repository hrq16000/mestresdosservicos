import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Contrato de canonical:
 *  - index.html NÃO pode conter canonical estático (venceria o da rota e
 *    apontaria todas as páginas para a home).
 *  - Todo canonical declarado em páginas/templates usa o host com www,
 *    o mesmo anunciado nos sitemaps.
 */
function walk(dir: string): string[] {
  let out: string[] = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    out = statSync(p).isDirectory() ? out.concat(walk(p)) : p.endsWith(".tsx") ? out.concat(p) : out;
  }
  return out;
}

describe("Canonical — fonte única por rota", () => {
  it("index.html não declara canonical estático", () => {
    expect(readFileSync("index.html", "utf8")).not.toMatch(/rel="canonical"/);
  });

  it("CanonicalManager está montado na árvore da aplicação", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    expect(app).toMatch(/<CanonicalManager\s*\/>/);
  });

  it("canonicais das páginas usam o host com www", () => {
    const offenders: string[] = [];
    for (const f of [...walk("src/pages"), ...walk("src/components")]) {
      const src = readFileSync(f, "utf8");
      for (const m of src.matchAll(/rel="canonical"[^>]*href=\{?["'`]([^"'`{]+)/g)) {
        if (/^https:\/\/mestredosservicos\.com\.br/.test(m[1])) offenders.push(`${f} → ${m[1]}`);
      }
    }
    expect(offenders, `canonical sem www:\n${offenders.join("\n")}`).toEqual([]);
  });
});
