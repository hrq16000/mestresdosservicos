import { expect, test } from "@playwright/test";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * RODADA 3U — Acessibilidade automatizada (axe-core) nas páginas empresariais
 * propagadas. Valida contraste, labels, landmarks, navegação por teclado e
 * ausência de violações críticas. Relatório em `reports/a11y-enterprise.json`.
 */

type AxeResult = {
  violations: Array<{ id: string; impact?: string; description: string; nodes: unknown[] }>;
};

const PAGES = ["/suporte-tecnico", "/backup-dados", "/rede-wifi"];
const FAIL_ON_IMPACTS = new Set(["critical"]);

const reportDir = path.resolve(process.cwd(), "reports");
const reportFile = path.join(reportDir, "a11y-enterprise.json");

async function appendReport(entry: Record<string, unknown>) {
  await fs.mkdir(reportDir, { recursive: true });
  let existing: Record<string, unknown>[] = [];
  try {
    existing = JSON.parse(await fs.readFile(reportFile, "utf8"));
  } catch { /* primeira execução */ }
  existing.push({ ...entry, ts: new Date().toISOString() });
  await fs.writeFile(reportFile, JSON.stringify(existing, null, 2));
}

for (const url of PAGES) {
  test(`a11y empresarial: ${url}`, async ({ page }, testInfo) => {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("navigation", { name: /Trilha de navegação/i }).first()).toBeVisible();

    await page.addScriptTag({ url: "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.0/axe.min.js" });
    const result: AxeResult = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: { run: (ctx: unknown, o: unknown) => Promise<AxeResult> } }).axe;
      return axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
      });
    });

    await appendReport({
      page: url,
      project: testInfo.project.name,
      violations: result.violations.map((v) => ({
        id: v.id, impact: v.impact, description: v.description, count: v.nodes.length,
      })),
    });

    const critical = result.violations.filter((v) => FAIL_ON_IMPACTS.has(v.impact ?? ""));
    expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);

    // Foco por teclado: o primeiro elemento focável deve ser visível e ter outline.
    await page.keyboard.press("Tab");
    const hasFocus = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return false;
      const s = getComputedStyle(el);
      return s.outlineStyle !== "none" || s.boxShadow !== "none" || el.matches(":focus-visible");
    });
    expect(hasFocus, "primeiro Tab deve produzir foco visível").toBeTruthy();
  });
}
