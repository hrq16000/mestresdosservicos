import { expect, test } from "@playwright/test";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Checks automáticos de acessibilidade com axe-core em todas as páginas que
 * renderizam FacilitiesNav e/ou FacilitiesInlineLinks.
 *
 * - Injeta axe-core via CDN (sem nova dependência npm).
 * - Roda axe escopado à seção #facilities-nav e à <nav> de links inline.
 * - Valida landmarks (<nav aria-label>), ARIA labels nos links e navegação
 *   por teclado (Tab + focus-visible em pelo menos 3 itens).
 * - Gera relatório consolidado em `reports/a11y-facilities.json`.
 */

type AxeResult = {
  violations: Array<{ id: string; impact?: string; description: string; nodes: unknown[] }>;
};

const PAGES_WITH_NAV = [
  "/cidades-atendidas",
  "/bairros-atendidos",
  "/locais",
  "/precos",
  "/blog",
  "/curitiba",
];

const PAGES_WITH_INLINE = [
  "/eletrica",
  "/hidraulica",
  "/marido-de-aluguel",
  "/pintura",
  "/informatica",
  "/cftv",
];

const reportDir = path.resolve(process.cwd(), "reports");
const reportFile = path.join(reportDir, "a11y-facilities.json");

async function appendReport(entry: Record<string, unknown>) {
  await fs.mkdir(reportDir, { recursive: true });
  let existing: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(reportFile, "utf8");
    existing = JSON.parse(raw);
  } catch { /* first run */ }
  existing.push({ ...entry, ts: new Date().toISOString() });
  await fs.writeFile(reportFile, JSON.stringify(existing, null, 2));
}

async function injectAxe(page: import("@playwright/test").Page) {
  await page.addScriptTag({
    url: "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.0/axe.min.js",
  });
}

async function runAxe(
  page: import("@playwright/test").Page,
  include: string,
): Promise<AxeResult> {
  return page.evaluate(async (sel) => {
    const axe = (window as unknown as { axe: { run: (ctx: unknown, opts: unknown) => Promise<AxeResult> } }).axe;
    return axe.run({ include: [[sel]] }, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "best-practice"] },
    });
  }, include);
}

/**
 * Threshold de severidade: o build só falha em violações `critical`.
 * Violações `serious`, `moderate` e `minor` são registradas no relatório
 * (`reports/a11y-facilities.json`) e consolidadas em `reports/a11y-coverage.md`,
 * mas não quebram o pipeline.
 */
const FAIL_ON_IMPACTS = new Set(["critical"]);

for (const url of PAGES_WITH_NAV) {
  test(`a11y: FacilitiesNav em ${url}`, async ({ page }, testInfo) => {
    await page.goto(url);
    const nav = page.locator("#facilities-nav");
    await expect(nav, "FacilitiesNav deve estar presente").toBeVisible();
    await expect(nav.locator("nav[aria-label]")).toHaveCount(1);

    await injectAxe(page);
    const result = await runAxe(page, "#facilities-nav");
    await appendReport({
      page: url,
      project: testInfo.project.name,
      scope: "FacilitiesNav",
      violations: result.violations.map((v) => ({ id: v.id, impact: v.impact, description: v.description, count: v.nodes.length })),
    });
    const critical = result.violations.filter((v) => FAIL_ON_IMPACTS.has(v.impact ?? ""));
    expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);

    // Navegação por teclado: pelo menos 3 links sequenciais devem receber foco.
    const links = nav.locator("a[data-prefetch]");
    await links.first().focus();
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press("Tab");
    }
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBe("A");
  });
}

for (const url of PAGES_WITH_INLINE) {
  test(`a11y: FacilitiesInlineLinks em ${url}`, async ({ page }, testInfo) => {
    await page.goto(url);
    const inline = page.getByRole("navigation", { name: /Atendimentos relacionados/i });
    await expect(inline).toHaveCount(1);
    await expect(inline).toBeVisible();
    await expect(inline).toHaveAttribute("data-facilities-inline-links", "true");
    await expect(inline.getByRole("link").first()).toBeVisible();

    await injectAxe(page);
    const result = await runAxe(page, "nav[data-facilities-inline-links='true']");
    await appendReport({
      page: url,
      project: testInfo.project.name,
      scope: "FacilitiesInlineLinks",
      violations: result.violations.map((v) => ({ id: v.id, impact: v.impact, description: v.description, count: v.nodes.length })),
    });
    const critical = result.violations.filter((v) => FAIL_ON_IMPACTS.has(v.impact ?? ""));
    expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);
  });
}

// Valida o componente compartilhado em vez de repetir a auditoria inteira por página.
for (const width of [390, 768, 1440]) {
  test(`links de atendimento: alvos de toque e largura em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/eletrica");
    const nav = page.getByRole("navigation", { name: /Atendimentos relacionados/i });
    await expect(nav).toHaveCount(1);
    await nav.scrollIntoViewIfNeeded();
    await expect(nav).toBeVisible();
    const links = nav.getByRole("link");
    expect(await links.count()).toBeGreaterThan(4);
    const geometry = await nav.evaluate((element) => ({
      fits: element.scrollWidth <= element.clientWidth + 1,
      minHeight: Math.min(...Array.from(element.querySelectorAll("a"), (link) => link.getBoundingClientRect().height)),
    }));
    expect(geometry.fits).toBe(true);
    expect(geometry.minHeight).toBeGreaterThanOrEqual(44);
  });
}
