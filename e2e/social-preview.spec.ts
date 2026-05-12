import { expect, test } from "@playwright/test";

const EXPECTED_OG = "https://www.mestredosservicos.com.br/og-image.jpg";
const routes: { path: string; type: string }[] = [
  { path: "/", type: "home" },
  { path: "/informatica", type: "servico" },
  { path: "/assistencia-tecnica", type: "servico" },
  { path: "/eletricista-curitiba", type: "servico-cidade" },
  { path: "/encanador-sao-jose-dos-pinhais", type: "servico-cidade" },
  { path: "/montagem-moveis-batel-curitiba", type: "bairro" },
  { path: "/montagem-moveis-centro-pinhais", type: "bairro" },
  { path: "/montagem-moveis-afonso-pena-sao-jose", type: "bairro" },
  { path: "/local/informatica-centro-curitiba", type: "bairro-servico" },
  { path: "/local/eletricista-batel-curitiba", type: "bairro-servico" },
  { path: "/conserto-tv-tcl-roku", type: "equipamento" },
  { path: "/conserto-geladeira", type: "equipamento" },
  { path: "/conserto-geladeira-curitiba", type: "equipamento-cidade" },
  { path: "/conserto-ar-condicionado-pinhais", type: "equipamento-cidade" },
  { path: "/reparo-macbook-curitiba", type: "premium" },
  { path: "/reparo-iphone-sao-jose-dos-pinhais", type: "premium" },
  { path: "/tecnicos", type: "hub" },
  { path: "/construcao", type: "hub" },
  { path: "/blog", type: "blog" },
  { path: "/auth", type: "auth" },
];

for (const { path, type } of routes) {
  test(`[${type}] ${path} mantém logo no header e cards sociais globais`, async ({ page }) => {
    await page.goto(path);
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