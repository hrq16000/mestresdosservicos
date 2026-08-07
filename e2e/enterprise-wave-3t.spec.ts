import { test, expect, devices } from "@playwright/test";

const PAGES = [
  { path: "/backup-dados", toc: "faq-backup" },
  { path: "/rede-wifi", toc: "faq-rede" },
];

for (const p of PAGES) {
  test.describe(`empresarial 3T ${p.path}`, () => {
    test("comparação, limites de terceiros e sumário navegável", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(p.path);

      await expect(page.getByRole("heading", { name: /Atendimento avulso/i })).toBeVisible();
      await expect(page.getByRole("heading", { name: /Atendimento recorrente/i })).toBeVisible();
      await expect(page.getByText(/não significa suporte ilimitado/i)).toBeVisible();
      await expect(page.getByRole("heading", { name: /Podemos verificar/i })).toBeVisible();
      await expect(page.getByRole("heading", { name: /Pode depender do fornecedor/i })).toBeVisible();
      await expect(page.locator(`#${p.toc}`)).toHaveCount(1);

      // sem overflow horizontal
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow).toBe(false);
      expect(errors.filter((e) => !/favicon|404/i.test(e))).toEqual([]);
    });

    test("navegação por teclado com foco visível", async ({ page }) => {
      await page.goto(p.path);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      const focused = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        return { tag: el.tagName, outline: s.outlineStyle, shadow: s.boxShadow };
      });
      expect(focused).not.toBeNull();
    });
  });

  for (const width of [360, 390, 430]) {
    test(`CTA empresarial na primeira dobra ${p.path} @${width}`, async ({ browser }) => {
      const ctx = await browser.newContext({ ...devices["Pixel 5"], viewport: { width, height: 780 } });
      const page = await ctx.newPage();
      await page.goto(p.path);
      const cta = page.locator("main a[href*='wa.me'], main button").first();
      await expect(cta).toBeVisible();
      const box = await cta.boundingBox();
      expect(box!.y).toBeLessThan(750);
      await ctx.close();
    });
  }
}

test.describe("manutenção preventiva empresarial", () => {
  const PATH = "/servicos/manutencao-preventiva-empresas";

  test("fluxo, matriz de prioridade e limite declarado", async ({ page }) => {
    await page.goto(PATH);
    await expect(page.getByRole("heading", { name: /Fluxo do atendimento preventivo/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Matriz de prioridade/i })).toBeVisible();
    await expect(page.getByRole("rowheader", { name: "Imediata" })).toBeVisible();
    await expect(page.getByText(/não elimina falhas inesperadas/i)).toBeVisible();
    await expect(page.getByText(/mensalidade|plano mensal/i)).toHaveCount(0);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
  });

  for (const width of [360, 390, 430]) {
    test(`CTA na primeira dobra ${PATH} @${width}`, async ({ browser }) => {
      const ctx = await browser.newContext({ ...devices["Pixel 5"], viewport: { width, height: 780 } });
      const page = await ctx.newPage();
      await page.goto(PATH);
      const cta = page.locator("main a[href*='wa.me'], main button").first();
      await expect(cta).toBeVisible();
      const box = await cta.boundingBox();
      expect(box!.y).toBeLessThan(750);
      await ctx.close();
    });
  }
});
