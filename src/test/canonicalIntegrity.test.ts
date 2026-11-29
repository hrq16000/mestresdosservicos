import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Contrato de canonical:
 *  - A rota raiz NÃO pode declarar canonical estático (venceria o da rota e
 *    apontaria todas as páginas para a home).
 *  - CanonicalManager deve permanecer montado no root do TanStack Start.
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
  const rootSource = readFileSync("src/routes/__root.tsx", "utf8");

  it("root do TanStack Start não declara canonical estático", () => {
    expect(rootSource).not.toMatch(/rel:\s*["']canonical["']/);
  });

  it("CanonicalManager está montado na árvore da aplicação", () => {
    expect(rootSource).toMatch(/<CanonicalManager\s*\/>/);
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
