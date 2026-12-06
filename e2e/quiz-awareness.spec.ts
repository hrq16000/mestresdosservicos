import { expect, test, type Page, type Locator } from "@playwright/test";

// Nenhuma requisição de QA sai para backend/WhatsApp reais. O navegador usa
// o app normal do dev server, com respostas sintéticas somente para o envio.
async function isolate(page: Page) {
  const inserts: { table: string; body: any }[] = [];
  const whatsapp: string[] = [];
  await page.addInitScript(() => {
    localStorage.setItem("mds_geo_asked_v1", "1");
    const geo = navigator.geolocation;
    if (geo) {
      Object.defineProperty(geo, "getCurrentPosition", { value: () => {
        (window as any).__qaGPSCalls = ((window as any).__qaGPSCalls || 0) + 1;
      } });
    }
    Object.defineProperty(window, "open", { value: (url: string) => {
      if (new URL(url).hostname === "wa.me") {
        (window as any).__qaWhatsApp = url;
        return {};
      }
      throw new Error("Navegação externa inesperada durante QA");
    } });
  });
  await page.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const local = ["127.0.0.1", "localhost"].includes(url.hostname);
    if (url.hostname === "wa.me") {
      whatsapp.push(url.href);
      await route.fulfill({ status: 200, contentType: "text/html", body: "<h1>WhatsApp simulado (QA)</h1>" });
      return;
    }
    const table = url.pathname.match(/\/rest\/v1\/(quiz_submissions|terms_acceptance)$/)?.[1];
    if (table && req.method() === "POST") {
      inserts.push({ table, body: req.postDataJSON() });
      await route.fulfill({ status: 201, headers: { "access-control-allow-origin": "*" }, body: "" });
      return;
    }
    if (table && req.method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": req.headers()["access-control-request-headers"] || "*",
      } });
      return;
    }
    if (local && req.method() === "GET") await route.continue();
    else await route.abort(); // inclui analytics, alertas, consultas de rede e terceiros
  });
  return { inserts, whatsapp };
}
async function dismissCookies(page: Page) {
  // SSR exibe os CTAs antes de seus handlers estarem ativos. O aviso de cookies
  // só monta no useEffect do cliente: espere esse sinal real de hidratação
  // e recuse a medição, sem sleeps fixos nem retries de clique.
  const consent = page.getByRole("dialog", { name: "Aviso de cookies" });
  await expect(consent).toBeVisible({ timeout: 30_000 });
  await consent.getByRole("button", { name: "Recusar cookies de medição" }).click();
  await expect(consent).toBeHidden();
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
function assertWhatsApp(raw: string) {
  const url = new URL(raw);
  expect(url.hostname).toBe("wa.me");
  expect(url.pathname).toBe("/5541997452053");
  const message = url.searchParams.get("text") || "";
  expect(message).toContain("480,00");
  expect(message).toContain("24 furos");
  expect(message).toContain("Colônia Rio Grande");
  expect(message).toContain("São José dos Pinhais");
  expect(message).not.toContain("Subtotal estimado de mão de obra: R$ 200");
}

test.describe("Funil de fixações — valores, etapas obrigatórias e revisão", () => {
  for (const width of [390, 768, 1440]) {
    test(`modal WhatsApp, ${width}px: não pula dados nem promete diagnóstico fixo`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      const qa = await isolate(page);
      await page.goto("/marido-de-aluguel");
      await dismissCookies(page);
      const dialog = page.getByRole("dialog", { name: /Como funciona o atendimento|Atendimento via WhatsApp/ });
      const group = dialog.getByRole("group", { name: /Simular mão de obra/i });
      const next = dialog.getByRole("button", { name: "Continuar", exact: true });
      await test.step("Abrir CTA contextual e validar pedido vazio", async () => {
        await page.locator("#main-content").getByTestId("whatsapp-cta-button").first().click();
        await expect(dialog).toBeVisible();
        await dialog.getByRole("button", { name: /Entendi, começar/i }).click();
        await expect(group).toBeVisible();
        await next.click();
        await expect(group).toBeVisible();
      });
      await test.step("Calcular alvenaria, tempo e superfície desconhecida", async () => {
        await simulate(group);
        await expect(dialog.getByRole("button", { name: /Ver custos e continuar/i })).toHaveCount(0);
      });
      await test.step("Obrigar seleção de urgência, imóvel, cidade e endereço", async () => {
        await next.click();
        await expect(dialog.getByText("Esta semana", { exact: true })).toBeVisible();
        await next.click();
        await expect(dialog.getByText("Selecione a urgência.", { exact: true })).toBeVisible();
        await dialog.getByText("Esta semana", { exact: true }).click();
        await next.click();
        await dialog.getByText("Apartamento", { exact: true }).click();
        await dialog.locator('input[list="mds-cidades-sugestoes"]').fill("São José dos Pinhais");
        await dialog.locator("#bairro").fill("Colônia Rio Grande");
        await next.click();
        await expect(dialog.locator("#endereco")).toBeVisible();
        await next.click();
        await expect(dialog.locator("#endereco")).toBeVisible();
        await dialog.locator("#endereco").fill("Rua de Teste, 123");
        await dialog.locator("#addr-confirm").click();
        await next.click();
      });
      await test.step("Condições sem diagnóstico fixo, revisão e retorno", async () => {
        await expect(dialog.getByText("Orçamento via WhatsApp: 100% grátis")).toBeVisible();
        await expect(dialog.getByText("Modalidade e valor dependem do serviço")).toBeVisible();
        await expect(dialog.getByText(/Visita técnica presencial: R\$ 99,99/i)).toHaveCount(0);
        await dialog.getByRole("button", { name: "Voltar", exact: true }).click();
        await expect(dialog.locator("#endereco")).toBeVisible();
        await next.click();
        await dialog.getByRole("button", { name: /Ir para contato/i }).click();
        await expect(dialog.getByLabel("Revisão da estimativa")).toContainText("480,00");
        await expect(dialog.getByRole("link", { name: /Conheça nosso trabalho no Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/mestresDosServicos");
        await dialog.getByRole("button", { name: /Enviar pelo WhatsApp/i }).click();
        await expect(dialog.locator("#nome")).toBeVisible();
        await expect(dialog.getByText("Mín. 2 caracteres.")).toBeVisible();
        expect(qa.inserts).toHaveLength(0);
        expect(await page.evaluate(() => (window as any).__qaGPSCalls || 0)).toBe(0);
      });
      if (width === 390) await test.step("Encaminhamento com dados fictícios e backend interceptado", async () => {
        await dialog.locator("#nome").fill("Cliente Teste");
        await dialog.locator("#tel").fill("41999990000");
        await dialog.getByRole("checkbox", { name: /Li e aceito/ }).click();
        await dialog.getByRole("button", { name: /Enviar pelo WhatsApp/i }).click();
        await expect.poll(() => page.evaluate(() => (window as any).__qaWhatsApp || "")).toContain("https://wa.me/");
        assertWhatsApp(await page.evaluate(() => (window as any).__qaWhatsApp));
        await expect.poll(() => qa.inserts.some(i => i.table === "quiz_submissions" && JSON.stringify(i.body).includes("480,00"))).toBe(true);
        expect(qa.whatsapp).toHaveLength(0);
      });
    });

    test(`orçamento premium, ${width}px: simula e revisa sem envio real`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      const qa = await isolate(page);
      await page.goto("/orcamento-quiz");
      await dismissCookies(page);
      const main = page.locator("#main-content");
      const next = main.getByRole("button", { name: /Avançar/i });
      await test.step("Escolher serviço e confirmar local", async () => {
        await main.getByRole("button", { name: /^Marido de Aluguel/ }).click();
        await expect(main.getByRole("heading", { name: "Onde será o atendimento?" })).toBeVisible();
        await next.click();
        await expect(main.getByRole("heading", { name: "Onde será o atendimento?" })).toBeVisible();
        await main.getByLabel("Cidade", { exact: true }).click();
        await page.getByRole("option", { name: "São José dos Pinhais" }).click();
        await main.getByLabel("Bairro *").fill("Colônia Rio Grande");
        await main.getByLabel("Endereço *").fill("Rua de Teste, 123");
        await main.locator("#orc-addr-confirm").click();
        await next.click();
      });
      const group = main.getByRole("group", { name: /Simular mão de obra/i });
      await test.step("Não aceitar pedido vazio nem urgência presumida", async () => {
        await next.click();
        await expect(group).toBeVisible();
        await simulate(group);
        await next.click();
        await expect(main.getByRole("heading", { name: "Qual a urgência?" })).toBeVisible();
        await next.click();
        await expect(main.getByRole("heading", { name: "Qual a urgência?" })).toBeVisible();
        await main.getByText("Esta semana", { exact: true }).click();
        await next.click();
      });
      await test.step("Revisão, edição e ausência de promessa de visita", async () => {
        await expect(main.getByLabel("Revisão da estimativa")).toContainText("480,00");
        await expect(main.getByText(/Diagnóstico R\$ 99,99:/)).toHaveCount(0);
        await expect(main.getByRole("link", { name: /Conheça nosso trabalho no Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/mestresDosServicos");
        await main.getByRole("button", { name: /Editar pedido e estimativa/i }).click();
        await expect(group.getByRole("status")).toContainText("24 furos");
        await next.click();
        await next.click();
        await expect(main.getByLabel("Revisão da estimativa")).toContainText("480,00");
        await main.getByRole("button", { name: /Falar no WhatsApp/ }).click();
        expect(qa.inserts).toHaveLength(0);
        expect(await page.evaluate(() => (window as any).__qaGPSCalls || 0)).toBe(0);
      });
      if (width === 390) await test.step("Envio simulado após revisão explícita", async () => {
        await main.getByLabel("Nome *").fill("Cliente Teste");
        await main.getByLabel("WhatsApp *").fill("41999990000");
        await main.getByRole("button", { name: /Falar no WhatsApp/ }).click();
        expect(qa.inserts).toHaveLength(0);
        await main.getByRole("checkbox", { name: /Revisei os dados/ }).click();
        await main.getByRole("button", { name: /Falar no WhatsApp/ }).click();
        await expect.poll(() => qa.whatsapp.length).toBe(1);
        assertWhatsApp(qa.whatsapp[0]);
        expect(qa.inserts.filter(i => i.table === "quiz_submissions")).toHaveLength(1);
        expect(JSON.stringify(qa.inserts.find(i => i.table === "quiz_submissions")?.body)).toContain("480,00");
      });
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
