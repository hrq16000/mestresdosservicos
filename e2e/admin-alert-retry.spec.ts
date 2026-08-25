import { test, expect } from "@playwright/test";

/**
 * Valida o fluxo "Reprocessar erros" do painel /admin/alertas-triagem.
 * O endpoint é interceptado para não depender do gateway externo:
 * checamos que o botão dispara a ação correta e que a lista é recarregada
 * (novo GET em admin_alert_log) após a resposta.
 */
test.describe("admin · reprocessar alertas com erro", () => {
  test("dispara a ação retry e recarrega a tabela de alertas", async ({ page }) => {
    let retryBody: unknown = null;
    let reloadedAfterRetry = false;
    let retried = false;

    await page.route("**/api/fn/alert-selftest", async (route) => {
      retryBody = JSON.parse(route.request().postData() ?? "{}");
      retried = true;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, action: "retry", processed: 2, recovered: 1, deduped: 1 }),
      });
    });

    await page.route("**/rest/v1/admin_alert_log**", async (route) => {
      if (retried) reloadedAfterRetry = true;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([]),
      });
    });

    await page.goto("/admin/alertas-triagem");

    const button = page.getByRole("button", { name: /reprocessar erros/i });
    if (!(await button.isVisible().catch(() => false))) {
      test.skip(true, "sessão admin indisponível neste ambiente");
    }

    await button.click();

    await expect.poll(() => retried, { timeout: 10_000 }).toBe(true);
    expect(retryBody).toMatchObject({ action: "retry" });

    await expect(page.getByText(/duplicados 1/i)).toBeVisible({ timeout: 10_000 });
    await expect.poll(() => reloadedAfterRetry, { timeout: 10_000 }).toBe(true);
  });
});
