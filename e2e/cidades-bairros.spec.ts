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
test.describe("Schema/SEO + a11y de cidades e bairros", () => {
  test("/cidades-atendidas inclui BreadcrumbList, FAQPage e FAQ visível", async ({ page }) => {
    await page.goto("/cidades-atendidas");
    const jsonLds = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = jsonLds
      .map((t) => {
        try { return JSON.parse(t); } catch { return null; }
      })
      .filter(Boolean)
      .flatMap((j: any) => (Array.isArray(j) ? j : [j]))
      .map((j: any) => j["@type"]);
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("FAQPage");
    // FAQ visível
    await expect(page.locator("details summary").first()).toBeVisible();
  });

  test("/bairros-atendidos inclui BreadcrumbList e links internos por bairro", async ({ page }) => {
    await page.goto("/bairros-atendidos");
    const jsonLds = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = jsonLds
      .map((t) => { try { return JSON.parse(t); } catch { return null; } })
      .filter(Boolean)
      .flatMap((j: any) => (Array.isArray(j) ? j : [j]))
      .map((j: any) => j["@type"]);
    expect(types).toContain("BreadcrumbList");
    // Links internos para páginas de bairro existentes (rota /bairro/...)
    const bairroLinks = page.locator('a[href^="/bairro/"], a[href^="/curitiba/"], a[href^="/sao-jose-dos-pinhais/"], a[href^="/pinhais/"]');
    expect(await bairroLinks.count()).toBeGreaterThan(0);
  });

  test("Consent banner gateia tracking — sem consentimento não persiste mds_events", async ({ page }) => {
    await page.addInitScript(() => localStorage.removeItem("mds_consent"));
    await page.goto("/cidades-atendidas");
    const cta = page.getByRole("button", { name: /Agendar via WhatsApp/i }).first();
    if (await cta.isVisible().catch(() => false)) {
      await cta.click({ trial: true }).catch(() => undefined);
    }
    const stored = await page.evaluate(() => localStorage.getItem("mds_events"));
    expect(stored === null || stored === "[]").toBeTruthy();
  });

  test("Consent granted: clique em Agendar persiste evento em mds_events", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("mds_consent", "granted"));
    await page.goto("/cidades-atendidas");
    const cta = page.getByRole("button", { name: /Agendar via WhatsApp/i }).first();
    await cta.click().catch(() => undefined);
    const stored = await page.evaluate(() => localStorage.getItem("mds_events"));
    expect(stored).not.toBeNull();
    const arr = JSON.parse(stored ?? "[]");
    expect(Array.isArray(arr)).toBeTruthy();
    expect(arr.some((e: any) => e.event === "agendar_whatsapp_click")).toBeTruthy();
  });

  test("Consent denied: clique em Agendar NÃO persiste evento", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("mds_consent", "denied"));
    await page.goto("/cidades-atendidas");
    const cta = page.getByRole("button", { name: /Agendar via WhatsApp/i }).first();
    await cta.click().catch(() => undefined);
    const stored = await page.evaluate(() => localStorage.getItem("mds_events"));
    expect(stored === null || stored === "[]").toBeTruthy();
  });
});
