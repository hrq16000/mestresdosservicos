import { test, expect, type Page } from "@playwright/test";

/**
 * Core Web Vitals do cluster de localidades (/local/*) e do hub
 * /diretorio-de-localidades. Gate de regressão de performance:
 *  - LCP  <= 2.5s
 *  - CLS  <= 0.1
 *  - TBT-proxy (long tasks) <= 400ms
 *  - DOM interativo <= 3.5s
 */
const BUDGETS = { lcp: 2500, cls: 0.1, longTasks: 400, domInteractive: 3500 };

const ROUTES = [
  "/diretorio-de-localidades",
  "/areas-atendidas",
];

async function collectVitals(page: Page) {
  return page.evaluate(
    () =>
      new Promise<{ lcp: number; cls: number; longTasks: number; domInteractive: number }>((resolve) => {
        let lcp = 0;
        let cls = 0;
        let longTasks = 0;

        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) lcp = Math.max(lcp, entry.startTime);
          }).observe({ type: "largest-contentful-paint", buffered: true });

          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as unknown as Array<{ value: number; hadRecentInput: boolean }>) {
              if (!entry.hadRecentInput) cls += entry.value;
            }
          }).observe({ type: "layout-shift", buffered: true });

          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) longTasks += Math.max(0, entry.duration - 50);
          }).observe({ type: "longtask", buffered: true });
        } catch {
          /* observers indisponíveis */
        }

        setTimeout(() => {
          const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
          resolve({ lcp, cls, longTasks, domInteractive: nav?.domInteractive ?? 0 });
        }, 3500);
      }),
  );
}

for (const route of ROUTES) {
  test(`Core Web Vitals dentro do orçamento em ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    const vitals = await collectVitals(page);
    console.log(route, vitals);
    expect(vitals.lcp, "LCP").toBeLessThanOrEqual(BUDGETS.lcp);
    expect(vitals.cls, "CLS").toBeLessThanOrEqual(BUDGETS.cls);
    expect(vitals.longTasks, "long tasks (TBT proxy)").toBeLessThanOrEqual(BUDGETS.longTasks);
    expect(vitals.domInteractive, "domInteractive").toBeLessThanOrEqual(BUDGETS.domInteractive);
  });
}

test("uma rota /local/* real carrega rápido e sem layout shift", async ({ page }) => {
  // pega o primeiro link /local/ do hub para não depender de slug fixo
  await page.goto("/diretorio-de-localidades", { waitUntil: "domcontentloaded" });
  const href = await page.locator('a[href^="/local/"]').first().getAttribute("href");
  test.skip(!href, "nenhum link /local/ encontrado no hub");

  await page.goto(href!, { waitUntil: "load" });
  const vitals = await collectVitals(page);
  console.log(href, vitals);
  expect(page.locator("h1")).toBeTruthy();
  expect(vitals.lcp, "LCP").toBeLessThanOrEqual(BUDGETS.lcp);
  expect(vitals.cls, "CLS").toBeLessThanOrEqual(BUDGETS.cls);
});


// Regressão específica do CLS encontrado no Lighthouse do build Nitro.
// Atrasa somente os WOFF2 existentes; não oculta consentimento nem submete o quiz.
for (const width of [375, 390]) {
  test(`hero local mantém geometria com fontes atrasadas em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    let releaseFonts!: () => void;
    const blockedFonts = new Promise<void>((resolve) => { releaseFonts = resolve; });
    await page.route("**/fonts/*.woff2", async (route) => {
      await blockedFonts;
      await route.continue();
    });
    try {
      await page.goto("/local/eletricista-batel-curitiba", { waitUntil: "domcontentloaded" });
      const hero = page.locator("section.local-service-hero");
      const cta = hero.getByTestId("whatsapp-cta-button");
      await expect(cta).toBeVisible();
      await expect(cta).toHaveCSS("font-family", /MDS Local Hero Montserrat/);
      // Propositadamente deixa a fonte indisponível além do bloqueio breve do
      // font-display: optional, para comparar antes/depois com fallback visível.
      await page.waitForTimeout(250);
      const before = await cta.boundingBox();
      expect(before).not.toBeNull();
      releaseFonts();
      await page.evaluate(async () => { await document.fonts.ready; });
      await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      const after = await cta.boundingBox();
      expect(after).not.toBeNull();
      for (const key of ["x", "y", "width", "height"] as const) {
        expect(Math.abs(after![key] - before![key]), `CTA ${key} após carregar fontes`).toBeLessThanOrEqual(1);
      }
      expect(after!.x).toBeGreaterThanOrEqual(0);
      expect(after!.x + after!.width).toBeLessThanOrEqual(width + 1);
      expect(after!.height).toBeGreaterThanOrEqual(44);
    } finally {
      releaseFonts();
    }
  });
}

for (const width of [768, 1440]) {
  test(`hero local preserva fonte de marca em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/local/eletricista-batel-curitiba", { waitUntil: "domcontentloaded" });
    const cta = page.locator("section.local-service-hero").getByTestId("whatsapp-cta-button");
    await expect(cta).toBeVisible();
    await expect(cta).toHaveCSS("font-family", /^["']?Montserrat["']?(?:,|$)/);
  });
}
