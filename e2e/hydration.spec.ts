import { test, expect } from "@playwright/test";

/**
 * Gate de hidratação (pós-migração TanStack Start).
 *
 * Detecta:
 * 1. Erros de hydration mismatch (React #418/#423/#425, "didn't match",
 *    "Hydration failed") — inclusive os causados por scripts que mutam o DOM
 *    antes do render estar completo (ex.: scroll-reveal marcando <section>).
 * 2. Loops de update ("Maximum update depth exceeded").
 * 3. Mutação prematura de atributos: nenhuma <section> pode receber
 *    [data-reveal] antes de a hidratação assentar (o scroll-reveal só pode
 *    rodar após o evento load + idle).
 * 4. Páginas em branco após hidratação.
 */

const ROUTES = ["/", "/servicos", "/informatica", "/facilities", "/areas-atendidas", "/blog"];

const HYDRATION_PATTERNS =
  /hydrat|didn't match|did not match|Minified React error #(418|423|425)|Maximum update depth/i;

for (const route of ROUTES) {
  test(`hidratação limpa em ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    // Instrumenta ANTES de navegar: registra qualquer atributo data-reveal
    // aplicado antes do evento load (mutação pré-hidratação = proibida).
    await page.addInitScript(() => {
      (window as unknown as { __earlyReveals: string[] }).__earlyReveals = [];
      const mo = new MutationObserver((muts) => {
        if (document.readyState === "complete") return;
        for (const m of muts) {
          if (m.type === "attributes" && m.attributeName === "data-reveal") {
            (window as unknown as { __earlyReveals: string[] }).__earlyReveals.push(
              (m.target as HTMLElement).tagName,
            );
          }
        }
      });
      document.addEventListener("DOMContentLoaded", () => {
        mo.observe(document.documentElement, {
          attributes: true,
          subtree: true,
          attributeFilter: ["data-reveal"],
        });
      });
    });

    const res = await page.goto(route, { waitUntil: "load" });
    expect(res?.ok(), `HTTP ${res?.status()} em ${route}`).toBeTruthy();

    // Janela para hidratação + idle callbacks (scroll-reveal agendado) + scroll
    await page.waitForTimeout(2500);
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(800);

    // 3. Nenhuma mutação de data-reveal antes do load
    const early = await page.evaluate(
      () => (window as unknown as { __earlyReveals: string[] }).__earlyReveals,
    );
    expect(early, `data-reveal aplicado antes do load em ${route}`).toEqual([]);

    // 1 + 2. Nenhum erro de hidratação/loop
    const hydrationErrors = errors.filter((e) => HYDRATION_PATTERNS.test(e));
    expect(hydrationErrors, `erros de hidratação em ${route}: ${hydrationErrors.join(" | ")}`).toEqual([]);

    // 4. Página não está em branco
    const bodyText = await page.locator("body").innerText();
    expect(bodyText.trim().length, `página em branco em ${route}`).toBeGreaterThan(100);
  });
}

test("slug inválido em /local/* renderiza NotFound sem loop de redirect", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/local/slug-que-nao-existe", { waitUntil: "load" });
  await page.waitForTimeout(2000);

  const loops = errors.filter((e) => /Maximum update depth/i.test(e));
  expect(loops, `loop de update em slug inválido: ${loops.join(" | ")}`).toEqual([]);
  await expect(page.locator("body")).toContainText(/não encontrada|404|voltar/i);
});
