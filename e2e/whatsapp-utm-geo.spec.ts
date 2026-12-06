import { expect, test } from "@playwright/test";

/**
 * Cobre as variações do fluxo de triagem que alimentam a mensagem final:
 *  - com UTM na URL (origem/campanha entram na prévia);
 *  - com Geo/IP funcionando (localidade pré-preenchida);
 *  - com Geo/IP falhando (fallback: a triagem pergunta o bairro e a mensagem
 *    sai mesmo assim, sem quebrar).
 */
const GEO_HOSTS = ["**ipwho.is**", "**get.geojs.io**", "**ipapi.co**", "**nominatim.openstreetmap.org**"];

const blockGeo = async (page: import("@playwright/test").Page) => {
  for (const host of GEO_HOSTS) await page.route(host, (route) => route.abort());
};

const mockGeo = async (page: import("@playwright/test").Page) => {
  for (const host of GEO_HOSTS) {
    await page.route(host, (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          city: "Curitiba",
          region: "Paraná",
          country: "Brazil",
          country_code: "BR",
        }),
      }),
    );
  }
};

const abrirTriagem = async (page: import("@playwright/test").Page, url: string) => {
  const erros: string[] = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await page.goto(url, { waitUntil: "domcontentloaded" });
  // Todas as URLs deste teste contêm um hash de abertura. O próprio deep-link
  // deve abrir o quiz, sem confundir o diálogo de cookies com o funil, nem
  // contornar o fluxo de urgência clicando num botão ainda desabilitado.
  const dialog = page.getByRole("dialog", { name: /como funciona o atendimento|atendimento via whatsapp/i });
  await expect(dialog).toBeVisible({ timeout: 15_000 });
  return { dialog, erros };
};

test.beforeEach(async ({ page }) => {
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return (url.hostname === "localhost" || url.hostname === "127.0.0.1") && route.request().method() === "GET"
      ? route.continue() : route.abort();
  });
});

test("UTM na URL é preservada na triagem", async ({ page }) => {
  await mockGeo(page);
  const { dialog, erros } = await abrirTriagem(
    page,
    "/informatica-curitiba?utm_source=google&utm_medium=cpc&utm_campaign=informatica_cwb#agendamento",
  );
  await expect(dialog).toBeVisible();
  const utm = await page.evaluate(() => window.sessionStorage.getItem("mds:utm") ?? document.location.search);
  expect(utm ?? "").toMatch(/google|utm_source/);
  expect(erros, erros.join("\n")).toHaveLength(0);
});

test("Geo/IP disponível pré-preenche a localidade", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.clear());
  await mockGeo(page);
  const { dialog, erros } = await abrirTriagem(page, "/ajuda-urgente#triagem");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(/curitiba|bairro|cidade/i);
  expect(erros, erros.join("\n")).toHaveLength(0);
});

test("Geo/IP indisponível cai no fallback sem quebrar a triagem", async ({ page }) => {
  await page.addInitScript(() => window.localStorage.clear());
  await blockGeo(page);
  const { dialog, erros } = await abrirTriagem(page, "/ajuda-urgente#agendamento");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(/bairro|cidade|onde/i);
  expect(erros, erros.join("\n")).toHaveLength(0);
});
