import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

/**
 * Garante que a deduplicação de React vale também no build de produção:
 * `resolve.dedupe` presente e nenhum alias/override apontando React para
 * um caminho alternativo (causa de dois dispatchers e tela branca).
 */
describe("dedupe de React no build", () => {
  const vite = readFileSync(resolve("vite.config.ts"), "utf8");
  const pkg = JSON.parse(readFileSync(resolve("package.json"), "utf8"));

  it("vite.config declara dedupe de react/react-dom/jsx-runtime", () => {
    expect(vite).toMatch(/dedupe:\s*\[[^\]]*"react"/);
    expect(vite).toMatch(/dedupe:\s*\[[^\]]*"react-dom"/);
    expect(vite).toMatch(/dedupe:\s*\[[^\]]*"react\/jsx-runtime"/);
  });

  it("não há alias de react no vite.config", () => {
    const aliasBlock = vite.match(/alias:\s*\{[\s\S]*?\}/)?.[0] ?? "";
    expect(aliasBlock).not.toMatch(/["']react/);
  });

  it("package.json não sobrescreve react via resolutions/overrides", () => {
    for (const field of ["resolutions", "overrides", "pnpm"] as const) {
      const value = JSON.stringify(pkg[field] ?? {});
      expect(value).not.toMatch(/"react(-dom)?"/);
    }
  });

  it("react e react-dom estão na mesma major", () => {
    const r = String(pkg.dependencies?.react ?? "");
    const d = String(pkg.dependencies?.["react-dom"] ?? "");
    expect(r.replace(/[^0-9.]/g, "").split(".")[0]).toBe(d.replace(/[^0-9.]/g, "").split(".")[0]);
  });
});
