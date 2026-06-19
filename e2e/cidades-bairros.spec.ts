import { expect, test } from "@playwright/test";

/**
 * Cobertura das novas páginas /cidades-atendidas e /bairros-atendidos
 * e da troca global do CTA para "Agendar via WhatsApp".
 */

test.describe("/cidades-atendidas", () => {
  test("renderiza h1, busca filtra e CTA padronizado existe", async ({ page }) => {
    await page.goto("/cidades-atendidas");
    await expect(page.getByRole("heading", { level: 1, name: /Cidades atendidas/i })).toBeVisible();

    // Chip de Pinhais filtra e remove Curitiba dos cards
    await page.getByRole("tab", { name: "Pinhais" }).click();
    await expect(page.getByRole("heading", { level: 2, name: /Pinhais/i })).toBeVisible();

    // Busca por texto livre
    await page.getByLabel(/Buscar cidade ou bairro/i).fill("São José");
    await expect(page.getByRole("heading", { level: 2, name: /São José/i })).toBeVisible();

    // Pelo menos um CTA "Agendar via WhatsApp"
    await expect(page.getByRole("button", { name: /Agendar via WhatsApp/i }).first()).toBeVisible();
  });

  test("/cidades-atendidos redireciona para o slug correto", async ({ page }) => {
    await page.goto("/cidades-atendidos");
    await expect(page).toHaveURL(/\/cidades-atendidas$/);
  });
});

test.describe("/bairros-atendidos", () => {
  test("lista bairros agrupados por cidade e filtra por chip", async ({ page }) => {
    await page.goto("/bairros-atendidos");
    await expect(page.getByRole("heading", { level: 1, name: /Bairros atendidos/i })).toBeVisible();

    await page.getByRole("tab", { name: "Curitiba" }).click();
    await expect(page.getByRole("heading", { level: 2, name: /^Curitiba/ })).toBeVisible();

    // CTA padronizado presente
    await expect(page.getByRole("button", { name: /Agendar via WhatsApp/i }).first()).toBeVisible();
  });
});

test.describe("CTA global", () => {
  test("home não exibe mais o texto antigo 'Chamar no WhatsApp'", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/Chamar no WhatsApp/i)).toHaveCount(0);
  });

  test("landing de Elétrica mostra o bloco padronizado de pricing", async ({ page }) => {
    await page.goto("/eletrica");
    await expect(page.getByText(/a partir de R\$ 99,99/i).first()).toBeVisible();
    await expect(page.getByText(/Orçamento pelo WhatsApp/i).first()).toBeVisible();
    await expect(page.getByText(/Abatido 100%/i).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /Agendar via WhatsApp/i }).first()).toBeVisible();
  });
});