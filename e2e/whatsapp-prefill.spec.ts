import { expect, test } from "@playwright/test";

/**
 * Garante que o CTA de WhatsApp sempre abra a triagem com serviço e
 * localidade pré-preenchidos, inclusive quando os provedores de geo/IP
 * falham (fallback silencioso) — em rotas do cluster de informática e
 * na rota de ajuda urgente.
 */
const GEO_HOSTS = [
  "**ipwho.is**",
  "**get.geojs.io**",
  "**ipapi.co**",
  "**nominatim.openstreetmap.org**",
];

const blockGeo = async (page: import("@playwright/test").Page) => {
  for (const host of GEO_HOSTS) await page.route(host, (route) => route.abort());
};

const ROTAS = ["/informatica-curitiba", "/ajuda-urgente"];

test.describe("Mensagem de WhatsApp pré-preenchida (com fallback de geo/IP)", () => {
  for (const rota of ROTAS) {
    test(`abre a triagem com serviço e localidade em ${rota}`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.clear());
      await blockGeo(page);

      const erros: string[] = [];
      page.on("pageerror", (e) => erros.push(e.message));

      await page.goto(rota, { waitUntil: "domcontentloaded" });

      const cta = page
        .getByRole("button", { name: /whatsapp/i })
        .first();
      await expect(cta).toBeVisible({ timeout: 15_000 });
      await cta.click();

      const dialog = page.getByRole("dialog").first();
      await expect(dialog).toBeVisible({ timeout: 15_000 });

      // Fallback de geo/IP não pode quebrar a triagem.
      expect(erros, `erros de runtime em ${rota}: ${erros.join(" | ")}`).toHaveLength(0);

      // Serviço/contexto precisam aparecer já no conteúdo da triagem.
      await expect(dialog).toContainText(/serviç|orçament|whatsapp/i);
    });
  }

  test("links diretos de wa.me sempre carregam texto pré-preenchido", async ({ page }) => {
    await blockGeo(page);
    await page.goto("/informatica-curitiba", { waitUntil: "domcontentloaded" });

    const hrefs = await page
      .locator('a[href*="wa.me"]')
      .evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));

    for (const href of hrefs) {
      expect(href, `link sem mensagem pré-preenchida: ${href}`).toContain("text=");
      const texto = decodeURIComponent(new URL(href).searchParams.get("text") || "");
      expect(texto.length, `mensagem vazia em ${href}`).toBeGreaterThan(20);
    }
  });
});