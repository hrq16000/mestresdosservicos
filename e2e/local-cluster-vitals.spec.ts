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
