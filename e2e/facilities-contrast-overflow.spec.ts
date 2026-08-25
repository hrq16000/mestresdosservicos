import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Auditoria automática de CONTRASTE (WCAG AA) + OVERFLOW horizontal
 * nas rotas de Facilities. Diferente de `facilities-a11y.spec.ts` (que audita
 * só os blocos de navegação), aqui o escopo é a página inteira e a regra
 * `color-contrast` é BLOQUEANTE — qualquer regressão de legibilidade
 * (ex.: botão secundário escuro sobre hero azul-marinho) quebra o build.
 */
const ROUTES = [
  "/facilities",
  "/facilities/condominios",
  "/facilities/imobiliarias",
  "/facilities/manutencao-preventiva",
];

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 900 },
];

const reportDir = path.resolve("reports");
const reportFile = path.join(reportDir, "facilities-contrast-overflow.json");

type AxeNode = { html: string; target: string[]; failureSummary?: string };
type AxeResult = { violations: Array<{ id: string; impact?: string; description: string; nodes: AxeNode[] }> };

async function appendReport(entry: Record<string, unknown>) {
  await fs.mkdir(reportDir, { recursive: true });
  let existing: Record<string, unknown>[] = [];
  try {
    existing = JSON.parse(await fs.readFile(reportFile, "utf8"));
  } catch { /* primeira execução */ }
  existing.push({ ...entry, ts: new Date().toISOString() });
  await fs.writeFile(reportFile, JSON.stringify(existing, null, 2));
}

async function runContrastAudit(page: Page): Promise<AxeResult> {
  await page.addScriptTag({ url: "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.0/axe.min.js" });
  return page.evaluate(async () => {
    const axe = (window as unknown as { axe: { run: (ctx: unknown, opts: unknown) => Promise<AxeResult> } }).axe;
    return axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } });
  });
}

/** Elementos cuja caixa ultrapassa a largura da viewport. */
async function overflowingElements(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out: Array<{ tag: string; cls: string; right: number; left: number }> = [];
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1 || r.left < -1) {
        out.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || "").toString().slice(0, 120),
          right: Math.round(r.right),
          left: Math.round(r.left),
        });
      }
      if (out.length >= 10) break;
    }
    return { vw, scrollWidth: document.documentElement.scrollWidth, out };
  });
}

for (const vp of VIEWPORTS) {
  test.describe(`Facilities · contraste + overflow (${vp.name})`, () => {
    // `reducedMotion` evita falso-positivo de contraste durante o fade-in das seções.
    test.use({ viewport: { width: vp.width, height: vp.height }, reducedMotion: "reduce" });

    for (const route of ROUTES) {
      test(`${route}`, async ({ page }, testInfo) => {
        await page.addInitScript(() => localStorage.setItem("mds_consent", "granted"));
        await page.goto(route, { waitUntil: "domcontentloaded" });
        await page.waitForTimeout(3000);

        // ---- Overflow horizontal -------------------------------------
        const overflow = await overflowingElements(page);
        await appendReport({
          route,
          viewport: vp.name,
          project: testInfo.project.name,
          scrollWidth: overflow.scrollWidth,
          clientWidth: overflow.vw,
          overflowing: overflow.out,
        });
        expect(
          overflow.scrollWidth,
          `Rolagem horizontal em ${route} (${vp.name}): ${JSON.stringify(overflow.out, null, 2)}`,
        ).toBeLessThanOrEqual(overflow.vw + 1);

        // ---- Contraste WCAG AA (bloqueante) --------------------------
        const result = await runContrastAudit(page);
        const contrast = result.violations.filter((v) => v.id === "color-contrast");
        const details = contrast.flatMap((v) =>
          v.nodes.map((n) => ({ target: n.target.join(" "), html: n.html.slice(0, 160), why: n.failureSummary?.slice(0, 240) })),
        );
        await appendReport({ route, viewport: vp.name, project: testInfo.project.name, contrastViolations: details });
        expect(details, `Contraste insuficiente em ${route} (${vp.name}):\n${JSON.stringify(details, null, 2)}`).toEqual([]);
      });
    }
  });
}
