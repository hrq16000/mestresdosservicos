import { expect, test } from "@playwright/test";

/**
 * Garante que os aliases e links internos entre monitor, placa e FAQs
 * carregam sem 404 (mobile e desktop, via projects do playwright.config).
 */

const ROUTES: Array<{ path: string; expectUrl: RegExp }> = [
  { path: "/conserto-monitor", expectUrl: /\/servicos\/conserto-monitor$/ },
  { path: "/servicos/conserto-monitor", expectUrl: /\/servicos\/conserto-monitor$/ },
  { path: "/conserto-placa", expectUrl: /\/reparo-placa-de-video$/ },
  { path: "/servicos/conserto-placa", expectUrl: /\/reparo-placa-de-video$/ },
  { path: "/reparo-placa-de-video", expectUrl: /\/reparo-placa-de-video$/ },
  { path: "/faq-assistencia-tecnica", expectUrl: /\/faq-assistencia-tecnica$/ },
  { path: "/assistencia-tecnica-curitiba", expectUrl: /\/assistencia-tecnica-curitiba$/ },
];

for (const route of ROUTES) {
  test(`rota ${route.path} carrega sem 404`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page).toHaveURL(route.expectUrl);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    await expect(page.getByText(/Página não encontrada|404/i)).toHaveCount(0);
  });
}

test("links internos de monitor e placa não apontam para rotas inexistentes", async ({ page }) => {
  for (const start of ["/servicos/conserto-monitor", "/reparo-placa-de-video"]) {
    await page.goto(start);
    const hrefs = await page
      .locator("main a[href^='/']")
      .evaluateAll((els) =>
        Array.from(new Set(els.map((e) => (e as HTMLAnchorElement).getAttribute("href") || "")))
          .filter((h) => h && !h.startsWith("//") && !h.includes("#"))
          .slice(0, 12),
      );

    for (const href of hrefs) {
      const res = await page.request.get(href);
      expect(res.status(), `${href} deve responder 200`).toBeLessThan(400);
    }
  }
});
