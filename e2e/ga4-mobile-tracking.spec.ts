import { test, expect, devices } from "@playwright/test";

/**
 * Mobile: valida que cliques em WhatsApp e Ligação empurram para o dataLayer
 * (GA4) os campos utm_term (serviço) e utm_content (origem__bairro).
 */
test.use({ ...devices["Pixel 5"] });

type DL = Record<string, unknown>;

const ROUTE = "/local/eletricista-batel-curitiba";

test.beforeEach(async ({ page }) => {
  // Consentimento é pré-requisito do trackClick (LGPD).
  await page.addInitScript(() => {
    localStorage.setItem("mds_consent", "granted");
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
  });
  await page.goto(ROUTE, { waitUntil: "domcontentloaded" });
});

const readEvents = (page: import("@playwright/test").Page, event: string) =>
  page.evaluate(
    (ev) =>
      ((window as unknown as { dataLayer?: DL[] }).dataLayer ?? []).filter(
        (e) => e && (e as DL).event === ev,
      ),
    event,
  );

test("clique no WhatsApp envia utm_term e utm_content ao GA4", async ({ page, context }) => {
  await context.route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.abort());
  const cta = page.getByRole("link", { name: /whatsapp/i }).first();
  await cta.scrollIntoViewIfNeeded();
  await cta.click({ force: true }).catch(() => {});

  await expect
    .poll(async () => (await readEvents(page, "whatsapp_click")).length, { timeout: 10_000 })
    .toBeGreaterThan(0);

  const [ev] = (await readEvents(page, "whatsapp_click")) as DL[];
  expect(typeof ev.utm_term).toBe("string");
  expect(ev.utm_term).not.toBe("");
  expect(String(ev.utm_content)).toMatch(/^[a-z0-9-]+__[a-z0-9-]+$/);
  // bairro e serviço precisam chegar preenchidos nesta rota de bairro
  expect(String(ev.utm_content).split("__")[1]).not.toBe("sem-bairro");
  expect(ev.utm_term).not.toBe("geral");
});

test("clique em Ligação envia utm_term e utm_content ao GA4", async ({ page }) => {
  const tel = page.locator('a[href^="tel:"]').first();
  const count = await tel.count();
  test.skip(count === 0, "sem CTA de ligação nesta rota");
  await tel.scrollIntoViewIfNeeded();
  await tel.click({ force: true }).catch(() => {});

  await expect
    .poll(async () => (await readEvents(page, "phone_click")).length, { timeout: 10_000 })
    .toBeGreaterThan(0);

  const [ev] = (await readEvents(page, "phone_click")) as DL[];
  expect(String(ev.utm_content)).toMatch(/^[a-z0-9-]+__[a-z0-9-]+$/);
  expect(typeof ev.utm_term).toBe("string");
});
