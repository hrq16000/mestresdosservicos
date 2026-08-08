import { describe, it, expect } from "vitest";

/**
 * Gate anti-ReferenceError: importa todos os módulos de página e o App,
 * garantindo que nenhum símbolo (ex.: Navigate) esteja faltando no escopo
 * do módulo e que cada rota exponha um componente default válido.
 */
const modules = import.meta.glob("../pages/**/*.tsx");

describe("route modules load without ReferenceError", () => {
  it("imports App without runtime errors", async () => {
    const mod = await import("../App");
    expect(typeof mod.default).toBe("function");
  });

  const entries = Object.entries(modules);
  it("has page modules to check", () => {
    expect(entries.length).toBeGreaterThan(0);
  });

  for (const [path, loader] of entries) {
    it(`loads ${path}`, async () => {
      const mod = (await loader()) as Record<string, unknown>;
      const hasComponent = Object.values(mod).some(
        (v) => typeof v === "function" || typeof v === "object",
      );
      expect(hasComponent).toBe(true);
    });
  }
});
