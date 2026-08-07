import { expect, test } from "@playwright/test";

/**
 * RODADA 3U — Regressão visual (screenshot diff) das páginas empresariais.
 * Cobre a primeira dobra em 360/390/430 e a posição do CTA principal.
 * Baselines: `e2e/enterprise-visual.spec.ts-snapshots/`.
 */

const PAGES = [
  { url: "/backup-dados", slug: "backup-dados" },
  { url: "/rede-wifi", slug: "rede-wifi" },
];
const WIDTHS = [360, 390, 430];

for (const { url, slug } of PAGES) {
  for (const width of WIDTHS) {
    test(`visual: ${url} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(600);
      // Congela animações para um diff estável.
      await page.addStyleTag({
        content: `*,*::before,*::after{animation:none!important;transition:none!important}`,
      });

      const cta = page.getByTestId("whatsapp-cta-button").first();
      await expect(cta).toBeVisible();
      const box = await cta.boundingBox();
      expect(box, "CTA deve ter caixa").not.toBeNull();
      expect(box!.y, "CTA principal deve ficar na primeira dobra").toBeLessThan(750);

      await expect(page).toHaveScreenshot(`${slug}-${width}.png`, {
        clip: { x: 0, y: 0, width, height: 900 },
        maxDiffPixelRatio: 0.02,
        animations: "disabled",
      });
    });
  }
}
