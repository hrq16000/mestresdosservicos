import { expect, test, type Page } from "@playwright/test";

/**
 * Matriz de CTAs de WhatsApp — roda em Desktop Chrome e Mobile Chrome.
 *
 * Valida, por rota de serviço e por rota de bairro, que:
 *  1. todo CTA/botão de WhatsApp abre a triagem (quiz) em vez de ir direto ao wa.me;
 *  2. a triagem já vem com o serviço pré-selecionado;
 *  3. rotas de bairro trazem cidade e bairro pré-preenchidos;
 *  4. o microcopy de valor inicial aparece junto do CTA quando o serviço tem catálogo;
 *  5. qualquer link direto wa.me da página carrega mensagem pré-preenchida (`text=`).
 */

const GEO_HOSTS = ["**ipwho.is**", "**get.geojs.io**", "**ipapi.co**", "**nominatim.openstreetmap.org**"];

const blockGeo = async (page: Page) => {
  for (const host of GEO_HOSTS) await page.route(host, (route) => route.abort());
};

const SERVICE_ROUTES: { path: string; servico: RegExp }[] = [
  { path: "/eletricista-curitiba", servico: /el[ée]tric/i },
  { path: "/encanador-curitiba", servico: /hidr[áa]ulic/i },
  { path: "/pintor-curitiba", servico: /pintura/i },
  { path: "/informatica-curitiba", servico: /inform[áa]tica|ti\b/i },
  { path: "/conserto-som-audio", servico: /assist[êe]ncia/i },
  { path: "/conserto-caixa-de-som", servico: /assist[êe]ncia/i },
  { path: "/conserto-fonte-scooter", servico: /assist[êe]ncia/i },
  { path: "/conserto-micro-system", servico: /assist[êe]ncia/i },
];

const BAIRRO_ROUTES = [
  { path: "/bairro/batel-curitiba", cidade: "Curitiba", bairro: "Batel" },
  { path: "/bairro/agua-verde-curitiba", cidade: "Curitiba", bairro: "Água Verde" },
];

/** O banner de cookies também é role=dialog e atrapalha os seletores. */
async function fecharCookies(page: Page) {
  const banner = page.getByRole("dialog", { name: "Aviso de cookies" });
  await banner.getByRole("button", { name: "Recusar cookies de medição" }).click();
  await expect(banner).toBeHidden();
}

async function abrirTriagem(page: Page) {
  await fecharCookies(page);
  const cta = page.getByTestId("whatsapp-cta-button").first();
  await expect(cta).toBeVisible({ timeout: 20_000 });
  await cta.click();
  const dialog = page.getByRole("dialog", { name: /como funciona o atendimento|atendimento via whatsapp/i });
  await expect(dialog).toBeVisible({ timeout: 20_000 });
  return dialog;
}

/**
 * A triagem abre numa tela de introdução ("Entendi, começar"). Este helper
 * avança até a etapa 1 real, onde serviço/cidade/bairro já vêm pré-preenchidos.
 */
async function avancarParaEtapa1(page: Page) {
  const dialog = await abrirTriagem(page);
  const comecar = dialog.getByRole("button", { name: /entendi, começar/i });
  await expect(comecar).toBeVisible();
  await comecar.click();
  await expect(page.getByTestId("quiz-context-summary").first()).toBeVisible({ timeout: 15_000 });
  return dialog;
}

test.describe("Matriz de CTAs de WhatsApp — mensagem pré-preenchida", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => window.localStorage.clear());
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      return (url.hostname === "localhost" || url.hostname === "127.0.0.1") && route.request().method() === "GET"
        ? route.continue() : route.abort();
    });
    await blockGeo(page);
  });

  for (const rota of SERVICE_ROUTES) {
    test(`serviço pré-selecionado em ${rota.path}`, async ({ page }) => {
      const erros: string[] = [];
      page.on("pageerror", (e) => erros.push(e.message));
      await page.goto(rota.path, { waitUntil: "domcontentloaded" });

      await avancarParaEtapa1(page);
      // A triagem já deve exibir o serviço do contexto da rota (chip, resumo
      // ou opção pré-selecionada) — sem exigir digitação do usuário.
      await expect(page.getByTestId("quiz-context-summary").first()).toContainText(rota.servico, {
        timeout: 15_000,
      });

      expect(erros, `erros de runtime em ${rota.path}: ${erros.join(" | ")}`).toHaveLength(0);
    });
  }

  for (const b of BAIRRO_ROUTES) {
    test(`cidade e bairro pré-preenchidos em ${b.path}`, async ({ page }) => {
      await page.goto(b.path, { waitUntil: "domcontentloaded" });
      await avancarParaEtapa1(page);
      const texto =
        (await page.getByTestId("quiz-context-summary").first().textContent()) || "";
      expect(texto).toMatch(new RegExp(b.bairro.split(" ")[0], "i"));
      expect(texto).toMatch(/curitiba/i);
    });
  }

  test("microcopy de valor inicial aparece junto do CTA", async ({ page }) => {
    await page.goto("/eletricista-curitiba", { waitUntil: "domcontentloaded" });
    const hint = page.getByTestId("cta-price-hint").first();
    await expect(hint).toBeVisible({ timeout: 20_000 });
    await expect(hint).toContainText(/Valor inicial/i);
    await expect(hint).toContainText(/R\$/);
  });

  test("links diretos wa.me sempre têm mensagem pré-preenchida", async ({ page }) => {
    for (const rota of ["/conserto-som-audio", "/bairro/batel-curitiba"]) {
      await page.goto(rota, { waitUntil: "domcontentloaded" });
      const hrefs = await page
        .locator('a[href*="wa.me"]')
        .evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
      for (const href of hrefs) {
        expect(href, `link sem mensagem em ${rota}: ${href}`).toContain("text=");
        const texto = decodeURIComponent(new URL(href).searchParams.get("text") || "");
        expect(texto.length, `mensagem curta em ${rota}`).toBeGreaterThan(20);
      }
    }
  });
});
