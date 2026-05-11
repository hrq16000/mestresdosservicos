import { expect, test } from "@playwright/test";

const EXPECTED_OG = "https://www.mestredosservicos.com.br/og-image.jpg";
const routes = [
  "/",
  "/informatica",
  "/assistencia-tecnica",
  "/montagem-moveis-batel-curitiba",
  "/local/informatica-centro-curitiba",
  "/conserto-tv-tcl-roku",
  "/tecnicos",
  "/construcao",
  "/blog",
  "/auth",
];

for (const route of routes) {
  test(`${route} mantém logo no header e cards sociais globais`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("header img[alt='Mestre dos Serviços']").first()).toBeVisible();

    for (const selector of [
      "meta[property='og:image']",
      "meta[property='og:image:url']",
      "meta[property='og:image:secure_url']",
      "meta[name='twitter:image']",
    ]) {
      await expect(page.locator(selector).first()).toHaveAttribute("content", EXPECTED_OG);
    }
  });
}