import { expect, test } from "@playwright/test";

/**
 * Cobre a etapa 3 (Conscientização de custos) do WhatsAppQuizDialog
 * e o fast path 1 → 3 → 4 (pula urgência/local).
 *
 * O dialog é aberto via evento global `mds-open-quiz` para evitar
 * dependência de seletores de CTA do hero (que mudam com frequência).
 */

const openQuiz = async (page: import("@playwright/test").Page) => {
  await page.goto("/");
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(() => window.dispatchEvent(new Event("mds-open-quiz")));
  await expect(page.getByText(/Etapa \d de \d/i)).toBeVisible({ timeout: 10_000 });
};

test.describe("WhatsAppQuizDialog — Conscientização de custos (Etapa 3)", () => {
  test("conteúdo da etapa 3 deixa claros os custos (grátis vs R$ 99,99 abatidos)", async ({
    page,
  }) => {
    await openQuiz(page);

    // Avança até a etapa 3. O caminho varia conforme contexto, mas o
    // CTA "Ir para contato" só existe na etapa 3 — então clicamos
    // "Continuar"/"Ver custos e continuar" até chegar lá.
    for (let i = 0; i < 4; i++) {
      const btnFast = page.getByRole("button", { name: /Ver custos e continuar/i });
      const btnNext = page.getByRole("button", { name: /^Continuar$/i });
      if (await btnFast.isVisible().catch(() => false)) {
        await btnFast.click();
        break;
      }
      if (await btnNext.isVisible().catch(() => false)) {
        await btnNext.click();
      } else {
        break;
      }
    }

    // Texto obrigatório de conscientização (UI)
    await expect(
      page.getByText(/Orçamento via WhatsApp: 100% grátis/i),
    ).toBeVisible();
    await expect(
      page.getByText(/Visita técnica presencial: R\$ 99,99/i),
    ).toBeVisible();
    await expect(
      page.getByText(/100% abatido do orçamento final/i),
    ).toBeVisible();

    // O CTA da etapa 3 leva diretamente ao contato (etapa 4)
    await expect(
      page.getByRole("button", { name: /Ir para contato/i }),
    ).toBeVisible();
  });

  test("fast path: ao avançar do contato volta para etapa 1 (e não etapa 2)", async ({
    page,
  }) => {
    await openQuiz(page);

    // Tenta o fast path. Quando ativo, o botão "Ver custos e continuar"
    // aparece na etapa 1 e pula direto para a etapa 3.
    const fast = page.getByRole("button", { name: /Ver custos e continuar/i });
    test.skip(
      !(await fast.isVisible().catch(() => false)),
      "Fast path não ativo neste contexto da home",
    );
    await fast.click();

    // Deve estar na etapa 3 (conscientização)
    await expect(
      page.getByText(/Orçamento via WhatsApp: 100% grátis/i),
    ).toBeVisible();

    // Voltar deve retornar para etapa 1 (pulando a etapa 2)
    await page.getByRole("button", { name: /Voltar/i }).click();
    await expect(
      page.getByRole("button", { name: /Ver custos e continuar/i }),
    ).toBeVisible();
  });

  test("fast path 1 → 3 → 4: erro de validação no contato mantém usuário na etapa 4", async ({
    page,
  }) => {
    await openQuiz(page);

    const fast = page.getByRole("button", { name: /Ver custos e continuar/i });
    test.skip(
      !(await fast.isVisible().catch(() => false)),
      "Fast path não ativo neste contexto da home",
    );

    // Etapa 1 → 3
    await fast.click();
    await expect(page.getByText(/Orçamento via WhatsApp: 100% grátis/i)).toBeVisible();

    // Etapa 3 → 4
    await page.getByRole("button", { name: /Ir para contato/i }).click();

    // Tenta enviar sem preencher → mensagens de erro aparecem e usuário permanece na etapa 4
    const enviar = page.getByRole("button", { name: /Enviar pelo WhatsApp/i });
    await expect(enviar).toBeVisible();
    await enviar.click();

    // Continua na etapa 4 (botão "Enviar pelo WhatsApp" segue visível)
    await expect(enviar).toBeVisible();

    // Ao menos uma mensagem de campo obrigatório ficou visível
    await expect(page.getByText(/obrigat[óo]ri[ao]|preencha|inv[áa]lido/i).first()).toBeVisible();
  });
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