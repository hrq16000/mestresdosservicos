import { test, expect, type Page } from "@playwright/test";

/**
 * Gate de acessibilidade: o microcopy "Valor inicial R$ ..." precisa manter
 * contraste WCAG AA (>= 4.5:1) sobre qualquer fundo — inclusive as seções
 * escuras (bg-hero) — em repouso, hover e focus. Roda em viewport mobile,
 * onde o CTA fica acima da dobra.
 */
const ROUTES = ["/", "/servicos/eletricista", "/informatica", "/facilities"];

function parseRgb(value: string): [number, number, number, number] {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return [255, 255, 255, 1];
  const parts = m[1].split(",").map((p) => parseFloat(p.trim()));
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function luminance([r, g, b]: [number, number, number, number]): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratioOf(hint: { color: string; opacity: number; background: string }): number {
  const fg = parseRgb(hint.color);
  const bg = parseRgb(hint.background);
  const alpha = (fg[3] ?? 1) * (hint.opacity || 1);
  const blended: [number, number, number, number] = [
    fg[0] * alpha + bg[0] * (1 - alpha),
    fg[1] * alpha + bg[1] * (1 - alpha),
    fg[2] * alpha + bg[2] * (1 - alpha),
    1,
  ];
  const l1 = luminance(blended);
  const l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

async function contrastOfPriceHints(page: Page) {
  return page.evaluate(() => {
    const opaqueBg = (el: Element | null): string => {
      let node: Element | null = el;
      while (node) {
        const bg = getComputedStyle(node).backgroundColor;
        if (bg && !bg.includes("rgba(0, 0, 0, 0)") && bg !== "transparent") return bg;
        node = node.parentElement;
      }
      return "rgb(255, 255, 255)";
    };
    return Array.from(document.querySelectorAll("[data-price-hint]")).map((el) => ({
      color: getComputedStyle(el).color,
      opacity: Number(getComputedStyle(el).opacity),
      // o próprio chip tem superfície opaca; se não tiver, sobe na árvore
      background:
        getComputedStyle(el).backgroundColor.includes("rgba(0, 0, 0, 0)")
          ? opaqueBg(el.parentElement)
          : getComputedStyle(el).backgroundColor,
      text: (el.textContent ?? "").slice(0, 40),
    }));
  });
}

/** Contraste do próprio botão de WhatsApp (label sobre a superfície do botão). */
async function contrastOfCtaButtons(page: Page) {
  return page.evaluate(() => {
    return Array.from(document.querySelectorAll('[data-testid="whatsapp-cta-button"]')).map((el) => ({
      color: getComputedStyle(el).color,
      opacity: Number(getComputedStyle(el).opacity),
      background: getComputedStyle(el).backgroundColor,
      text: (el.textContent ?? "").slice(0, 40),
    }));
  });
}

for (const route of ROUTES) {
  test(`price hint + botão mantêm contraste AA em ${route} (mobile)`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route, { waitUntil: "networkidle" });

    for (const hint of await contrastOfPriceHints(page)) {
      expect(ratioOf(hint), `repouso "${hint.text}" (${hint.color} sobre ${hint.background})`).toBeGreaterThanOrEqual(4.5);
    }
    for (const btn of await contrastOfCtaButtons(page)) {
      expect(ratioOf(btn), `botão WhatsApp "${btn.text}"`).toBeGreaterThanOrEqual(4.5);
    }

    // hover + focus no primeiro CTA visível
    const cta = page.locator('[data-testid="whatsapp-cta-button"]').first();
    if (await cta.count()) {
      await cta.hover();
      for (const hint of await contrastOfPriceHints(page)) {
        expect(ratioOf(hint), `hover "${hint.text}"`).toBeGreaterThanOrEqual(4.5);
      }
      await cta.focus();
      for (const hint of await contrastOfPriceHints(page)) {
        expect(ratioOf(hint), `focus "${hint.text}"`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
}

test("regressão visual mobile — price hint em seção escura (bg-hero)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  const hint = page.locator("[data-price-hint]").first();
  await hint.waitFor({ state: "visible" });
  await page.evaluate(() => {
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
  });
  await expect(hint).toHaveScreenshot("price-hint-dark-mobile.png", {
    maxDiffPixelRatio: 0.03,
    animations: "disabled",
  });
});
