import { test, expect } from "@playwright/test";

/**
 * Valida que cada chip de CityQuickChips dispara o evento `whatsapp_click`
 * no dataLayer com city/neighborhood/surface esperados, e que o link aponta
 * para wa.me com a mensagem pré-preenchida correta.
 */
test.describe("CityQuickChips — tracking de cliques", () => {
  test.beforeEach(async ({ page, context }) => {
    // Bloqueia abertura de nova aba para WhatsApp e impede navegação real.
    await context.route("https://wa.me/**", (route) => route.fulfill({ status: 200, body: "" }));
    await page.addInitScript(() => {
      (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    });
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 3));
    await page.waitForSelector("#cidades", { state: "attached" });
  });

  const targets = [
    { city: "Curitiba", text: "Curitiba" },
    { city: "São José dos Pinhais", text: "São José dos Pinhais" },
    { city: "Pinhais", text: "Pinhais" },
    { city: "Piraquara", text: "Piraquara" },
  ];

  for (const t of targets) {
    test(`chip cidade ${t.city} dispara dataLayer correto`, async ({ page }) => {
      const link = page.locator("#cidades a", { hasText: new RegExp(`^${t.text}$`) }).first();
      await expect(link).toBeVisible();
      const href = await link.getAttribute("href");
      expect(href).toContain("wa.me/5541997452053");
      expect(decodeURIComponent(href!)).toContain(t.city);
      expect(decodeURIComponent(href!)).toContain("R$ 99,99");

      await link.click({ button: "left", modifiers: [] });
      const events = await page.evaluate(
        () => (window as unknown as { dataLayer: Array<Record<string, unknown>> }).dataLayer
      );
      const wa = events.find((e) => e.event === "whatsapp_click");
      expect(wa, "dataLayer deve conter whatsapp_click").toBeTruthy();
      expect(wa!.surface).toBe("home_city_chips");
      expect(wa!.city).toBe(t.city);
    });
  }

  test("chip de bairro envia city e neighborhood", async ({ page }) => {
    const link = page.locator("#bairros a", { hasText: "Centro (Pinhais)" }).first();
    await expect(link).toBeVisible();
    await link.click();
    const events = await page.evaluate(
      () => (window as unknown as { dataLayer: Array<Record<string, unknown>> }).dataLayer
    );
    const wa = events.find((e) => e.event === "whatsapp_click");
    expect(wa).toBeTruthy();
    expect(wa!.city).toBe("Pinhais");
    expect(wa!.neighborhood).toBe("Centro");
    expect(wa!.surface).toBe("home_bairro_chips");
  });
});
