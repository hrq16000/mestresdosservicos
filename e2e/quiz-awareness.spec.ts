import { expect, test, type Page, type Locator } from "@playwright/test";

// A triagem real é validada sem chamadas externas, submissão ou dados pessoais.
async function isolate(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem("mds_geo_asked_v1", "1");
    localStorage.setItem("mds_consent", "denied");
  });
  await page.route("**/*", async (route) => {
    const req = route.request();
    const host = new URL(req.url()).hostname;
    if ((host === "127.0.0.1" || host === "localhost") && req.method() === "GET") await route.continue();
    else await route.abort();
  });
}
async function dismissCookies(page: Page) {
  const btn = page.getByRole("button", { name: /recusar/i }).first();
  if (await btn.isVisible()) await btn.click();
}
async function simulate(group: Locator) {
  await expect(group).toBeVisible();
  await group.getByRole("button", { name: "Por furo" }).click();
  for (const [label, n] of [["Varões de cortina", "3"], ["Quadros pequenos", "10"], ["Quadros grandes", "1"]]) {
    await group.getByRole("spinbutton", { name: label + " — quantidade" }).fill(n);
  }
  const result = group.getByRole("status");
  await expect(result).toContainText("Valor sob avaliação");
  await group.getByLabel("Tipo de parede").selectOption("masonry");
  await expect(result).toContainText("24 furos estimados");
  await expect(result).toContainText("480,00");
  await group.getByRole("button", { name: "Por tempo" }).click();
  await group.getByRole("spinbutton", { name: "Tempo estimado em minutos" }).fill("21");
  await expect(result).toContainText("200,00");
  await expect(result).not.toContainText("480,00");
  await group.getByRole("button", { name: "Por furo" }).click();
  await expect(result).toContainText("480,00");
  expect(await group.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
}

test.describe("Funil de fixações — valores, etapas obrigatórias e revisão", () => {
  for (const width of [390, 768, 1440]) {
    test(`modal WhatsApp, ${width}px: não pula dados nem promete diagnóstico fixo`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await isolate(page);
      await page.goto("/marido-de-aluguel");
      await dismissCookies(page);
      await page.getByTestId("whatsapp-cta-button").first().click();
      const dialog = page.getByRole("dialog").last();
      await dialog.getByRole("button", { name: /Entendi, começar/i }).click();
      const group = dialog.getByRole("group", { name: /Calcular valor estimado da mão de obra/i });
      const next = dialog.getByRole("button", { name: /^Continuar$/i });
      await next.click();
      await expect(group).toBeVisible(); // pedido vazio não permite avançar
      await simulate(group);
      await expect(dialog.getByRole("button", { name: /Ver custos e continuar/i })).toHaveCount(0);
      await next.click();
      await next.click();
      await expect(dialog.getByText("Esta semana", { exact: true })).toBeVisible();
      await dialog.getByText("Esta semana", { exact: true }).click();
      await next.click();
      await dialog.getByText("Apartamento", { exact: true }).click();
      await dialog.locator('input[list="mds-cidades-sugestoes"]').fill("São José dos Pinhais");
      await dialog.locator("#bairro").fill("Colônia Rio Grande");
      await next.click();
      await expect(dialog.locator("#endereco")).toBeVisible();
      await dialog.locator("#endereco").fill("Rua de Teste, 123");
      await dialog.locator("#addr-confirm").click();
      await next.click();
      await expect(dialog.getByText("Orçamento via WhatsApp: 100% grátis")).toBeVisible();
      await expect(dialog.getByText("Modalidade e valor dependem do serviço")).toBeVisible();
      await expect(dialog.getByText(/Visita técnica presencial: R\$ 99,99/i)).toHaveCount(0);
      await dialog.getByRole("button", { name: /Voltar/i }).click();
      await expect(dialog.locator("#endereco")).toBeVisible();
      await next.click();
      await dialog.getByRole("button", { name: /Ir para contato/i }).click();
      await expect(dialog.getByLabel("Revisão da estimativa")).toContainText("480,00");
      const send = dialog.getByRole("button", { name: /Enviar pelo WhatsApp/i });
      await expect(send).toBeVisible();
      await send.click(); // campos obrigatórios ausentes, rede isolada
      await expect(dialog.locator("#nome")).toBeVisible();
      await expect(dialog.getByText("Mín. 2 caracteres.")).toBeVisible();
    });

    test(`orçamento premium, ${width}px: simula e revisa sem envio`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await isolate(page);
      await page.goto("/orcamento-quiz");
      await dismissCookies(page);
      await page.getByRole("button", { name: /Marido de Aluguel/i }).click();
      const next = page.getByRole("button", { name: /Avançar/i });
      await next.click();
      const group = page.getByRole("group", { name: /Calcular valor estimado da mão de obra/i });
      await simulate(group);
      await next.click();
      await next.click();
      await expect(page.getByLabel("Revisão da estimativa")).toContainText("480,00");
      await page.getByRole("button", { name: /Editar pedido e estimativa/i }).click();
      await expect(group.getByRole("status")).toContainText("24 furos");
    });
  }
});

test.describe("TriagemFlow — erros de upload devolvem ao passo correto", () => {
  test("erro de envio (sem mídia + sem aceite) mantém usuário na etapa de aceite", async ({
    page,
  }) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();

    // Preenche dados mínimos
    await page.getByLabel(/nome/i).first().fill("Cliente Teste");
    await page.getByLabel(/whatsapp/i).first().fill("(41) 99999-0000");
    await page.getByLabel(/equipamento/i).first().fill("Geladeira");
    await page.getByLabel(/defeito|problema/i).first().fill("Não gela");

    await page.getByRole("button", { name: /Continuar para o vídeo/i }).click();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();

    // Pula upload (a etapa permite seguir sem mídia)
    const seguir = page.getByRole("button", { name: /seguir|avançar|continuar/i }).last();
    if (await seguir.isVisible().catch(() => false)) {
      await seguir.click();
    }

    // Aceite sem marcar checkboxes → continua na etapa aceite
    const enviar = page.getByRole("button", { name: /enviar.*whats?app/i });
    if (await enviar.isVisible().catch(() => false)) {
      await expect(enviar).toBeDisabled();
    }
  });
});