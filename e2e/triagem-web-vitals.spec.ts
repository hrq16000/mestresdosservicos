import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Core Web Vitals do fluxo de triagem: mede LCP e CLS nas páginas de serviço
 * e o CLS provocado pela ABERTURA DO MODAL de triagem (skeletons, lazy-loading
 * e animações não podem degradar a experiência).
 *
 * Orçamentos (budget) conservadores para ambiente de CI/preview:
 *   LCP <= 4000ms  ·  CLS <= 0.1  ·  CLS do modal <= 0.05
 */
const BUDGET = { lcp: 4000, cls: 0.1, modalCls: 0.05 };

const ROUTES = ["/", "/facilities", "/servicos/eletrica"];

const reportDir = path.resolve("reports");
const reportFile = path.join(reportDir, "triagem-web-vitals.json");

async function appendReport(entry: Record<string, unknown>) {
  await fs.mkdir(reportDir, { recursive: true });
  let existing: Record<string, unknown>[] = [];
  try {
    existing = JSON.parse(await fs.readFile(reportFile, "utf8"));
  } catch { /* primeira execução */ }
  existing.push({ ...entry, ts: new Date().toISOString() });
  await fs.writeFile(reportFile, JSON.stringify(existing, null, 2));
}

/** Instala observers antes de qualquer render para não perder entradas. */
async function installVitals(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __lcp: number; __cls: number; __clsMark: number };
    w.__lcp = 0;
    w.__cls = 0;
    w.__clsMark = 0;
    try {
      new PerformanceObserver((l) => {
        const es = l.getEntries();
        const last = es[es.length - 1] as PerformanceEntry | undefined;
        if (last) w.__lcp = last.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput?: boolean }>) {
          if (!e.hadRecentInput) w.__cls += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch { /* navegador sem suporte */ }
  });
}

const readVitals = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { __lcp: number; __cls: number; __clsMark: number };
    return { lcp: Math.round(w.__lcp), cls: +w.__cls.toFixed(4), clsMark: w.__clsMark };
  });

test.describe("Core Web Vitals — páginas de triagem", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  for (const route of ROUTES) {
    test(`LCP/CLS dentro do orçamento em ${route}`, async ({ page }, testInfo) => {
      await page.addInitScript(() => localStorage.setItem("mds_consent", "granted"));
      await installVitals(page);
      await page.goto(route, { waitUntil: "load" });
      await page.waitForTimeout(3000);

      const v = await readVitals(page);
      await appendReport({ route, project: testInfo.project.name, scope: "page", ...v, budget: BUDGET });

      expect(v.lcp, `LCP ${v.lcp}ms em ${route}`).toBeLessThanOrEqual(BUDGET.lcp);
      expect(v.cls, `CLS ${v.cls} em ${route}`).toBeLessThanOrEqual(BUDGET.cls);
    });
  }

  test("abertura do modal de triagem não gera layout shift relevante", async ({ page }, testInfo) => {
    await page.addInitScript(() => localStorage.setItem("mds_consent", "granted"));
    await installVitals(page);
    await page.goto("/facilities", { waitUntil: "load" });
    await page.waitForTimeout(2500);

    const before = await readVitals(page);
    await page.evaluate(() => {
      window.location.hash = "agendamento";
    });
    const dialog = page.locator("[role=dialog]").first();
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await page.waitForTimeout(1500);

    const after = await readVitals(page);
    const delta = +(after.cls - before.cls).toFixed(4);
    await appendReport({ route: "/facilities#agendamento", project: testInfo.project.name, scope: "modal", before, after, delta, budget: BUDGET });

    expect(delta, `CLS adicionado pela abertura do modal: ${delta}`).toBeLessThanOrEqual(BUDGET.modalCls);
  });
});
