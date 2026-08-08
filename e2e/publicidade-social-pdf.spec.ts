import { test, expect, devices } from "@playwright/test";

/**
 * Valida em mobile e desktop:
 * - /patrocinadores resolve para /publicidade (alias comercial)
 * - og:image / twitter:image presentes e absolutos
 * - botão de download do mídia kit gera o PDF
 */
const viewports = [
  { name: "mobile", viewport: devices["Pixel 5"].viewport },
  { name: "desktop", viewport: { width: 1280, height: 900 } },
];

for (const v of viewports) {
  test.describe(`publicidade (${v.name})`, () => {
    test.use({ viewport: v.viewport });

    test("alias /patrocinadores + metadados sociais", async ({ page }) => {
      await page.goto("/patrocinadores");
      await expect(page).toHaveURL(/\/publicidade$/);
      const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      const tw = await page.locator('meta[name="twitter:image"]').first().getAttribute("content");
      expect(og).toMatch(/^https:\/\//);
      expect(tw).toMatch(/^https:\/\//);
      await expect(page.locator('meta[name="twitter:card"]').first()).toHaveAttribute(
        "content",
        "summary_large_image",
      );
    });

    test("download do mídia kit em PDF", async ({ page }) => {
      await page.goto("/publicidade");
      const btn = page.getByRole("button", { name: /mídia kit/i }).first();
      await btn.scrollIntoViewIfNeeded();
      const [download] = await Promise.all([page.waitForEvent("download"), btn.click()]);
      expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    });
  });
}
