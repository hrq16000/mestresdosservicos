import { expect, test } from "@playwright/test";

/**
 * Smoke de indexabilidade do cluster de localidades.
 * Cada rota precisa: HTTP 200, canonical self-referencing, sem noindex e
 * exatamente um grafo JSON-LD coerente (LocalBusiness + Service + BreadcrumbList).
 */
const SITE = "https://www.mestredosservicos.com.br";

const ROTAS = [
  "/local/eletricista-batel-curitiba",
  "/local/encanador-centro-curitiba",
  "/local/pintor-agua-verde-curitiba",
  "/local/marido-centro-pinhais-pinhais",
  "/local/informatica-centro-colombo-colombo",
  "/local/cftv-centro-araucaria-araucaria",
  "/areas-atendidas",
  "/diretorio-de-localidades",
];

const flat = (nodes: unknown[]): Record<string, unknown>[] =>
  nodes.flatMap((n) => {
    const o = n as Record<string, unknown>;
    return Array.isArray(o?.["@graph"]) ? (o["@graph"] as Record<string, unknown>[]) : [o];
  });

for (const rota of ROTAS) {
  test(`indexável: ${rota}`, async ({ page }) => {
    const res = await page.goto(rota, { waitUntil: "domcontentloaded" });
    expect(res?.status(), `status de ${rota}`).toBe(200);

    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(`${SITE}${rota}`);

    const robots = await page.locator('meta[name="robots"]').all();
    for (const m of robots) expect((await m.getAttribute("content")) ?? "").not.toMatch(/noindex/i);

    await expect(page.locator("h1")).toHaveCount(1);
  });
}

test.describe("JSON-LD das rotas /local/*", () => {
  for (const rota of ROTAS.filter((r) => r.startsWith("/local/"))) {
    test(`grafo único e sem @id duplicado: ${rota}`, async ({ page }) => {
      await page.goto(rota, { waitUntil: "domcontentloaded" });
      // Helmet injeta o grafo da rota após a hidratação.
      await page.waitForFunction(
        () =>
          [...document.querySelectorAll('script[type="application/ld+json"]')].some((s) =>
            (s.textContent || "").includes("#service"),
          ),
        undefined,
        { timeout: 15_000 },
      );
      const blocos = await page.locator('script[type="application/ld+json"]').allTextContents();
      const nodes = flat(blocos.map((b) => JSON.parse(b)));

      const types = nodes.flatMap((n) => {
        const t = n["@type"];
        return Array.isArray(t) ? (t as string[]) : [t as string];
      });
      expect(types).toContain("LocalBusiness");
      expect(types).toContain("Service");
      expect(types).toContain("BreadcrumbList");
      expect(types.filter((t) => t === "Service")).toHaveLength(1);
      expect(types.filter((t) => t === "BreadcrumbList")).toHaveLength(1);

      const ids = nodes.map((n) => n["@id"]).filter(Boolean) as string[];
      expect(new Set(ids).size, `@id duplicado em ${rota}: ${ids.join(", ")}`).toBe(ids.length);
    });
  }
});
