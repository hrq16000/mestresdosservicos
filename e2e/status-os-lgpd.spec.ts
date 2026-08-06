import { test, expect } from "@playwright/test";

/** O consentimento LGPD é barreira obrigatória antes de qualquer dado da OS. */
for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 },
]) {
  test.describe(`/status-os LGPD (${viewport.name})`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test("bloqueia consulta sem aceite e libera após aceitar", async ({ page }) => {
      await page.goto("/status-os");

      const phone = page.getByLabel(/WhatsApp com DDD/i);
      await phone.fill("41997452053");

      const submit = page.getByRole("button", { name: /Consultar meus chamados/i });
      await expect(submit).toBeDisabled();

      // Nenhum dado sensível na tela antes do aceite.
      await expect(page.getByText(/Protocolo\s+OS-/i)).toHaveCount(0);

      const consent = page.getByRole("checkbox");
      await consent.check();
      await expect(submit).toBeEnabled();

      await consent.uncheck();
      await expect(submit).toBeDisabled();
    });

    test("mostra o aviso de privacidade com opção de descarte", async ({ page }) => {
      await page.goto("/status-os");
      await expect(page.getByText(/Privacidade e LGPD/i)).toBeVisible();
      await expect(page.getByRole("link", { name: /excluir meus dados/i })).toBeVisible();
    });
  });
}
