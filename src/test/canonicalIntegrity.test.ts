import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Contrato de canonical:
 *  - O head da rota raiz NÃO pode conter canonical estático (venceria o da rota e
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
  it("rota raiz não declara canonical estático", () => {
    const root = readFileSync("src/routes/__root.tsx", "utf8");
    expect(root).not.toMatch(/rel\s*[:=]\s*["']canonical["']/);
    if (existsSync("index.html")) {
      expect(readFileSync("index.html", "utf8")).not.toMatch(/rel\s*=\s*["']canonical["']/);
    }
  });

  it("CanonicalManager está montado na árvore da aplicação", () => {
    const app = readFileSync("src/routes/__root.tsx", "utf8");
    expect(app).toMatch(/<CanonicalManager\s*\/>/);
  });

  it("canonicais das páginas usam o host com www", () => {
    const offenders: string[] = [];
    for (const f of [...walk("src/pages"), ...walk("src/components"), ...walk("src/routes")]) {
      const src = readFileSync(f, "utf8");
      const jsxLinks = src.matchAll(/rel="canonical"[^>]*href=\{?["'`]([^"'`{]+)/g);
      const headLinks = src.matchAll(/rel\s*:\s*["']canonical["'][^}]*href\s*:\s*["'`]([^"'`{]+)/g);
      for (const m of [...jsxLinks, ...headLinks]) {
        if (/^https:\/\/mestredosservicos\.com\.br/.test(m[1])) offenders.push(`${f} → ${m[1]}`);
      }
    }
    expect(offenders, `canonical sem www:\n${offenders.join("\n")}`).toEqual([]);
  });
});
