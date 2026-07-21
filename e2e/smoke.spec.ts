import { test, expect } from "@playwright/test";

test.describe("smoke — preview /", () => {
  test("carrega, hidrata e mostra elementos críticos", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const res = await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(res?.ok(), `HTTP ${res?.status()}`).toBeTruthy();

    // Header + main region após hidratação
    await expect(page.locator("header")).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("main")).toBeVisible({ timeout: 15_000 });
    // H1 da home
    await expect(page.locator("h1").first()).toBeVisible();

    // Nenhum erro fatal no console
    const fatal = errors.filter((e) => !/Failed to load resource|net::ERR/i.test(e));
    expect(fatal, `console/page errors: ${fatal.join(" | ")}`).toEqual([]);
  });

  test("rota /conserto-tv-smart-sao-jose-dos-pinhais renderiza com H1 correto", async ({ page }) => {
    await page.goto("/conserto-tv-smart-sao-jose-dos-pinhais", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/Conserto de TV Smart em São José dos Pinhais/i);
  });
});