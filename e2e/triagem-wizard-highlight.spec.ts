import { expect, test } from "@playwright/test";

/**
 * UX de validação do wizard de triagem (WhatsAppQuizDialog).
 *
 * Regressão coberta: ao tentar avançar sem a "Descrição do problema", o campo
 * precisa (1) existir na etapa correta, (2) receber highlight visual,
 * (3) receber foco real e (4) estar visível na viewport (auto-scroll).
 */
const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1280, height: 900 },
];

for (const vp of VIEWPORTS) {
  test.describe(`Wizard de triagem — validação (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test("destaca, foca e rola até 'Descrição do problema'", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("mds_consent", "granted"));
      await page.goto("/facilities#agendamento");

      const dialog = page.locator("[role=dialog]").first();
      await expect(dialog).toBeVisible({ timeout: 15000 });

      // Etapa 0 → etapa 1
      await dialog.getByRole("button", { name: /Entendi, começar/i }).click();

      // Seleciona um serviço para isolar a validação da descrição
      await dialog.getByRole("radio", { name: /^Elétrica$/i }).first().click();

      const problem = page.locator("#problem");
      await expect(problem).toBeVisible();
      await expect(problem).toHaveValue("");

      await dialog.getByRole("button", { name: /^Continuar$/i }).click();

      // 1) toast informa exatamente o campo pendente
      await expect(page.locator("[data-sonner-toast]").first()).toContainText(/Descrição do problema/i);

      // 2) highlight visual aplicado no campo exato
      await expect(page.locator('#problem[data-highlight="true"]')).toHaveCount(1);
      await expect(problem).toHaveAttribute("aria-invalid", "true");

      // 3) foco real no campo
      await expect(problem).toBeFocused();

      // 4) auto-scroll: campo dentro da viewport
      const box = await problem.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(vp.height);

      // Preenchendo, o wizard avança normalmente (zero regressão)
      await problem.fill("Disjuntor desarmando toda vez que ligo o chuveiro.");
      await dialog.getByRole("button", { name: /^Continuar$/i }).click();
      await expect(page.locator('#problem[data-highlight="true"]')).toHaveCount(0);
    });
  });
}
