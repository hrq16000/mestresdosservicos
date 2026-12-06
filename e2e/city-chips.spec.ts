import { test, expect } from "@playwright/test";

/**
 * Valida que cada chip de CityQuickChips dispara o evento `whatsapp_click`
 * no dataLayer com city/neighborhood/surface esperados, e que o link aponta
 * para wa.me com a mensagem pré-preenchida correta.
 */
test.describe("CityQuickChips — tracking de cliques", () => {
  test.beforeEach(async ({ page, context }) => {
    // Sem WhatsApp, GA4 ou inserts reais. Aceite explícito também aguarda hidratação.
    await context.route("**/*", route => {
      const url = new URL(route.request().url());
      return (url.hostname === "localhost" || url.hostname === "127.0.0.1") && route.request().method() === "GET"
        ? route.continue() : route.abort();
    });
    await page.goto("/");
    const cookies = page.getByRole("dialog", { name: "Aviso de cookies" });
    await cookies.getByRole("button", { name: "Aceitar apenas cookies de analytics" }).click();
    await expect(cookies).toBeHidden();
    // A lista fica recolhida por padrão; abrir pelo controle nativo é parte do fluxo real.
    await page.locator("#cidades summary").click();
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
      const quiz = page.getByRole("dialog", { name: /como funciona o atendimento|atendimento via whatsapp/i });
      await expect(quiz.getByTestId("quiz-context-summary")).toContainText(t.city);
      const events = await page.evaluate(
        () => (window as unknown as { dataLayer: Array<Record<string, unknown>> }).dataLayer
      );
      const clicks = events.filter((e) => e.event === "whatsapp_click");
      expect(clicks).toHaveLength(1);
      const wa = clicks[0];
      expect(wa, "dataLayer deve conter whatsapp_click").toBeTruthy();
      expect(wa!.surface).toBe("home_city_chips");
      expect(wa!.city).toBe(t.city);
    });
  }

  test("chip de bairro envia city e neighborhood", async ({ page }) => {
    const link = page.locator("#bairros a", { hasText: "Centro (Pinhais)" }).first();
    await expect(link).toBeVisible();
    await link.click();
    const quiz = page.getByRole("dialog", { name: /como funciona o atendimento|atendimento via whatsapp/i });
    await expect(quiz.getByTestId("quiz-context-summary")).toContainText("Centro");
    await expect(quiz.getByTestId("quiz-context-summary")).toContainText("Pinhais");
    const events = await page.evaluate(
      () => (window as unknown as { dataLayer: Array<Record<string, unknown>> }).dataLayer
    );
    const clicks = events.filter((e) => e.event === "whatsapp_click");
    expect(clicks).toHaveLength(1);
    const wa = clicks[0];
    expect(wa).toBeTruthy();
    expect(wa!.city).toBe("Pinhais");
    expect(wa!.neighborhood).toBe("Centro");
    expect(wa!.surface).toBe("home_bairro_chips");
  });
});
