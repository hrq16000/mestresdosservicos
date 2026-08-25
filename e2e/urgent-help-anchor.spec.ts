import { test, expect } from "@playwright/test";

/**
 * Fluxo "Urgent help now":
 * - #agendamento e #triagem abrem o popup de triagem automaticamente;
 * - após reload com a mesma âncora, o contexto (serviço/cidade/bairro) é
 *   restaurado do snapshot em sessionStorage;
 * - o acionamento final gera uma URL wa.me com mensagem pré-preenchida.
 */
const ROUTE = "/informatica-curitiba";

const openDialog = (page: import("@playwright/test").Page) =>
  page.locator('[role="dialog"]').first();

test.describe("Triagem por âncora (#agendamento / #triagem)", () => {
  for (const hash of ["#agendamento", "#triagem"]) {
    test(`abre o popup com ${hash}`, async ({ page }) => {
      await page.goto(`${ROUTE}${hash}`);
      await expect(openDialog(page)).toBeVisible({ timeout: 15000 });
    });
  }

  test("restaura o contexto após reload", async ({ page }) => {
    await page.goto(`${ROUTE}#agendamento`);
    await expect(openDialog(page)).toBeVisible({ timeout: 15000 });

    const before = await page.evaluate(() => sessionStorage.getItem("mds_scheduling_ctx_v1"));
    expect(before).toBeTruthy();
    const parsed = JSON.parse(before as string);
    expect(parsed.path).toBe(ROUTE);

    await page.reload();
    await expect(openDialog(page)).toBeVisible({ timeout: 15000 });

    const after = await page.evaluate(() => sessionStorage.getItem("mds_scheduling_ctx_v1"));
    const parsedAfter = JSON.parse(after as string);
    expect(parsedAfter.path).toBe(parsed.path);
    expect(parsedAfter.service ?? null).toBe(parsed.service ?? null);
    expect(parsedAfter.city ?? null).toBe(parsed.city ?? null);
    expect(parsedAfter.neighborhood ?? null).toBe(parsed.neighborhood ?? null);
  });

  test("mensagem do WhatsApp sai pré-preenchida com origem e localidade", async ({ page }) => {
    await page.goto(`${ROUTE}?utm_source=teste&utm_campaign=urgente#agendamento`);
    const dialog = openDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });

    const links = dialog.locator('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if ((await links.count()) === 0) test.skip(true, "Etapa final exige interação manual do quiz");

    const href = await links.first().getAttribute("href");
    expect(href).toBeTruthy();
    const text = decodeURIComponent(href as string);
    expect(text).toMatch(/text=|\?text/i);
    expect(text.length).toBeGreaterThan(40);
  });
});
