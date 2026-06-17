import { expect, test } from "@playwright/test";

/**
 * Smoke E2E do fluxo /triagem-preview:
 * - Etapa Gate aparece e oferece ação principal e abandono
 * - Abandono leva à tela de agradecimento sem perder o draft (Voltar restaura)
 * - Avança para upload e aceite, valida os 3 checkboxes obrigatórios
 * - Persiste rascunho em localStorage e retoma após reload
 */
test.describe("Triagem Preview", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => window.localStorage.clear());
  });

  test("gate → upload → aceite com persistência", async ({ page }) => {
    await page.goto("/triagem-preview");

    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: /continuar/i }).click();
    await expect(
      page.getByRole("heading", { name: /Confirme seus dados/i }),
    ).toBeVisible();

    await page.getByLabel("Nome completo").fill("Cliente Teste");
    await page.getByLabel("WhatsApp").fill("41997452053");
    await page.getByLabel("Equipamento").fill("TV Samsung 55");
    await page
      .getByLabel(/Descrição do defeito/i)
      .fill("Não liga após queda de energia, sem imagem na tela.");

    const submit = page.getByRole("button", { name: /Confirmar e abrir WhatsApp/i });
    await expect(submit).toBeDisabled();

    // Recarrega e confirma retomada
    await page.reload();
    await expect(
      page.getByRole("heading", { name: /Confirme seus dados/i }),
    ).toBeVisible();
    await expect(page.getByLabel("Nome completo")).toHaveValue("Cliente Teste");
    await expect(page.getByText(/Retomamos seu progresso/i)).toBeVisible();
  });

  test("abandono mostra tela de agradecimento", async ({ page }) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /Não tenho interesse/i }).click();
    await expect(
      page.getByRole("heading", { name: /Agradecemos o seu tempo/i }),
    ).toBeVisible();
    await page.getByRole("button", { name: /Voltar/i }).click();
    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();
  });

  test("draft expirado (>24h) é descartado e volta ao gate", async ({ page }) => {
    await page.addInitScript(() => {
      const oldDraft = {
        step: "aceite",
        form: {
          nome: "Antigo",
          telefone: "41999999999",
          equipamento: "TV antiga",
          defeito: "Defeito antigo qualquer",
        },
        accept1: true,
        accept2: true,
        accept3: true,
        accept4: true,
        media: [],
        updatedAt: Date.now() - 25 * 60 * 60 * 1000, // 25h atrás
      };
      window.localStorage.setItem("mds_triagem_draft_v1", JSON.stringify(oldDraft));
    });
    await page.goto("/triagem-preview");
    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();
    await expect(page.getByText(/Retomamos seu progresso/i)).not.toBeVisible();
  });

  test("4 checkboxes obrigatórios habilitam o submit", async ({ page }) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();
    await page.getByRole("button", { name: /continuar/i }).click();
    await page.getByLabel("Nome completo").fill("Cliente Teste");
    await page.getByLabel("WhatsApp").fill("41997452053");
    await page.getByLabel("Equipamento").fill("iPhone 12");
    await page
      .getByLabel(/Descrição do defeito/i)
      .fill("Tela sem imagem após queda, áudio funcionando.");
    const submit = page.getByRole("button", { name: /Confirmar e abrir WhatsApp/i });
    await expect(submit).toBeDisabled();
    // Marca os 4 checkboxes
    const checks = page.locator('button[role="checkbox"]');
    await expect(checks).toHaveCount(4);
    for (let i = 0; i < 4; i++) await checks.nth(i).click();
    await expect(submit).toBeEnabled();
  });
});