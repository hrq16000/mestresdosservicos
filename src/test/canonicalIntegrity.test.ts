import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Contrato TanStack Start:
 * - canonical é resolvido por rota via CanonicalManager montado na root route;
 * - a root não declara um canonical estático que sobrescreva as rotas;
 * - canonicais literais devem usar o host canônico com www.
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
  const root = readFileSync("src/routes/__root.tsx", "utf8");

  it("CanonicalManager está montado na root route", () => {
    expect(root).toMatch(/import CanonicalManager from "@\/components\/CanonicalManager"/);
    expect(root).toMatch(/<CanonicalManager\s*\/>/);
  });

  it("root route não declara canonical estático global", () => {
    expect(root).not.toMatch(/rel:\s*["']canonical["']/);
  });

  it("canonicais literais das páginas usam o host com www", () => {
    const offenders: string[] = [];
    for (const f of [...walk("src/pages"), ...walk("src/components")]) {
      const src = readFileSync(f, "utf8");
      for (const m of src.matchAll(/rel="canonical"[^>]*href=\{?["']([^"'{]+)/g)) {
        if (/^https:\/\/mestredosservicos\.com\.br/.test(m[1])) offenders.push(f + " → " + m[1]);
      }
    }
    expect(offenders, "canonical sem www:\n" + offenders.join("\n")).toEqual([]);
  });
});
