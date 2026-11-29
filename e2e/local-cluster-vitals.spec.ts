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

// Mesma fonte de marca (mesmo WOFF2), mas sem troca tardia no hero/CTA.
async function withDelayedFonts(
  page: Page,
  route: string,
  width: number,
  check: (releaseFonts: () => void) => Promise<void>,
) {
  await page.setViewportSize({ width, height: 900 });
  // Isola a geometria das fontes, não a animação de entrada.
  await page.emulateMedia({ reducedMotion: "reduce" });
  let releaseFonts!: () => void;
  const blockedFonts = new Promise<void>((resolve) => { releaseFonts = resolve; });
  await page.route("**/fonts/*.woff2", async (request) => {
    await blockedFonts;
    await request.continue();
  });
  try {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await check(releaseFonts);
  } finally {
    releaseFonts();
  }
}

async function assertStableFontGeometry(
  page: Page,
  targets: { name: string; locator: ReturnType<Page["locator"]> }[],
  releaseFonts: () => void,
) {
  await page.waitForTimeout(250); // além do período de bloqueio de font-display: optional
  const before = await Promise.all(targets.map(({ locator }) => locator.boundingBox()));
  releaseFonts();
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  const after = await Promise.all(targets.map(({ locator }) => locator.boundingBox()));
  for (let i = 0; i < targets.length; i++) {
    expect(before[i], targets[i].name).not.toBeNull();
    expect(after[i], targets[i].name).not.toBeNull();
    for (const key of ["x", "y", "width", "height"] as const) {
      expect(Math.abs(after[i]![key] - before[i]![key]), `${targets[i].name} ${key}`).toBeLessThanOrEqual(1);
    }
  }
}

for (const width of [768, 1440]) {
  test(`hero local e bloco de preço preservam fonte de marca e geometria em ${width}px`, async ({ page }) => {
    await withDelayedFonts(page, "/local/eletricista-batel-curitiba", width, async (releaseFonts) => {
      const hero = page.locator("section.local-service-hero");
      const cta = hero.getByTestId("whatsapp-cta-button");
      const price = page.locator('section[data-cta="price-whatsapp"]');
      await expect(cta).toBeVisible();
      await expect(price).toBeVisible();
      await expect(cta).toHaveCSS("font-family", /MDS Local Hero Montserrat/);
      await expect(price.locator(".font-display").first()).toHaveCSS("font-family", /MDS Local Hero Montserrat/);
      await expect(price).toHaveCSS("font-family", /MDS Local Hero Inter/);
      await assertStableFontGeometry(page, [{ name: "hero CTA", locator: cta }, { name: "price section", locator: price }], releaseFonts);
    });
  });
}

for (const width of [375, 390]) {
  test(`hero MacBook mantém CTA estável com fontes atrasadas em ${width}px`, async ({ page }) => {
    await withDelayedFonts(page, "/reparo-macbook-curitiba", width, async (releaseFonts) => {
      const hero = page.locator("section.premium-repair-hero");
      const cta = hero.getByTestId("whatsapp-cta-button");
      await expect(cta).toBeVisible();
      await expect(hero).toHaveCSS("font-family", /MDS Local Hero Inter/);
      await expect(hero.locator("h1")).toHaveCSS("font-family", /MDS Local Hero Montserrat/);
      await expect(cta).toHaveCSS("font-family", /MDS Local Hero Montserrat/);
      await assertStableFontGeometry(page, [{ name: "MacBook CTA", locator: cta }], releaseFonts);
      const box = await cta.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    });
  });
}
