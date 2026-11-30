import { expect, test, type Page } from "@playwright/test";

const DRAFT_KEY = "mds_triagem_draft_v1";
const readDraft = (page: Page) => page.evaluate((key) => {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}, DRAFT_KEY);

/**
 * Smoke E2E do fluxo /triagem-preview:
 * Ordem das etapas: Gate → Dados → Upload → Aceite → OK.
 * - Gate: ação principal + abandono
 * - Dados: nome/whatsapp/equipamento/defeito (4 campos)
 * - Upload: validação client-side (tipo inválido, arquivo grande, limite de quantidade)
 * - Aceite: 4 checkboxes obrigatórios + prévia da mensagem
 * - Persistência localStorage + retomada após reload
 */
test.describe("Triagem Preview", () => {
  // Playwright cria um BrowserContext isolado por teste. Não limpar storage
  // em addInitScript: ele roda novamente em reload e invalida o teste de retomada.

  const preencherDados = async (page: import("@playwright/test").Page) => {
    await page.getByLabel("Nome completo").fill("Cliente Teste");
    await page.getByLabel("WhatsApp").fill("41997452053");
    await page.getByLabel("Equipamento").fill("TV Samsung 55");
    await page
      .getByLabel(/Descrição do defeito/i)
      .fill("Não liga após queda de energia, sem imagem na tela.");
  };

  test("gate → dados → upload → aceite com persistência", async ({ page }) => {
    const hydrationErrors: string[] = [];
    const hydrationPattern = /hydration|didn't match|did not match|Minified React error #(418|423|425)/i;
    page.on("pageerror", (error) => {
      if (hydrationPattern.test(error.message)) hydrationErrors.push(error.message);
    });
    page.on("console", (message) => {
      if (message.type() === "error" && hydrationPattern.test(message.text())) hydrationErrors.push(message.text());
    });
    await page.goto("/triagem-preview");

    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();

    // Etapa Dados (nova)
    await expect(
      page.getByRole("heading", { name: /Conte sobre você e o equipamento/i }),
    ).toBeVisible();
    await preencherDados(page);
    await page.getByRole("button", { name: /Continuar para o vídeo/i }).click();

    // Etapa Upload
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
    await page.getByRole("button", { name: /continuar/i }).click();

    // Etapa Aceite
    await expect(
      page.getByRole("heading", { name: /Revise e confirme os termos/i }),
    ).toBeVisible();

    const submit = page.getByRole("button", { name: /Confirmar e abrir WhatsApp/i });
    await expect(submit).toBeDisabled();

    // Aguarda a gravação real (debounce), sem limpar ou reseedar o storage.
    await expect.poll(() => readDraft(page)).toMatchObject({
      step: "aceite",
      form: { nome: "Cliente Teste", equipamento: "TV Samsung 55" },
      accept1: false, accept2: false, accept3: false, accept4: false,
    });
    await page.reload();
    await expect(
      page.getByRole("heading", { name: /Revise e confirme os termos/i }),
    ).toBeVisible();
    await expect(page.getByText("Cliente Teste").first()).toBeVisible();
    await expect(page.getByText(/Retomamos seu progresso/i)).toBeVisible();
    await expect(submit).toBeDisabled();
    expect(hydrationErrors).toEqual([]);
  });

  test("abandono mostra tela de agradecimento", async ({ page }) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /Não tenho interesse/i }).click();
    await expect(
      page.getByRole("heading", { name: /Agradecemos o seu tempo/i }),
    ).toBeVisible();
    await page.getByRole("button", { name: /Voltar/i }).click();
    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();
  });

  test("draft expirado (>24h) é descartado e volta ao gate", async ({ page }) => {
    await page.addInitScript(() => {
      const oldDraft = {
        step: "aceite",
        form: {
          nome: "Antigo",
          telefone: "41999999999",
          equipamento: "TV antiga",
          defeito: "Defeito antigo qualquer",
        },
        accept1: true,
        accept2: true,
        accept3: true,
        accept4: true,
        media: [],
        updatedAt: Date.now() - 25 * 60 * 60 * 1000, // 25h atrás
      };
      window.localStorage.setItem("mds_triagem_draft_v1", JSON.stringify(oldDraft));
    });
    await page.goto("/triagem-preview");
    await expect(
      page.getByRole("heading", { name: /Diagnóstico Transparente/i }),
    ).toBeVisible();
    await expect(page.getByText(/Retomamos seu progresso/i)).not.toBeVisible();
  });

  test("4 checkboxes obrigatórios habilitam o submit", async ({ page }) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();
    await page.getByLabel("Nome completo").fill("Cliente Teste");
    await page.getByLabel("WhatsApp").fill("41997452053");
    await page.getByLabel("Equipamento").fill("iPhone 12");
    await page
      .getByLabel(/Descrição do defeito/i)
      .fill("Tela sem imagem após queda, áudio funcionando.");
    await page.getByRole("button", { name: /Continuar para o vídeo/i }).click();
    await page.getByRole("button", { name: /continuar/i }).click();
    const submit = page.getByRole("button", { name: /Confirmar e abrir WhatsApp/i });
    await expect(submit).toBeDisabled();
    // Marca os 4 checkboxes
    const checks = page.locator('button[role="checkbox"]');
    await expect(checks).toHaveCount(4);
    for (let i = 0; i < 4; i++) await checks.nth(i).click();
    await expect(submit).toBeEnabled();
  });

  // Helper: avança até a etapa upload com dados preenchidos
  const irParaUpload = async (page: import("@playwright/test").Page) => {
    await page.goto("/triagem-preview");
    await page.getByRole("button", { name: /quero uma solução definitiva/i }).click();
    await preencherDados(page);
    await page.getByRole("button", { name: /Continuar para o vídeo/i }).click();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
  };

  test("upload: tipo inválido (.txt) mostra erro e mantém na etapa upload", async ({ page }) => {
    await irParaUpload(page);
    await page.setInputFiles("#triagem-media", {
      name: "nota.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("conteudo inválido"),
    });
    await expect(page.getByText(/Formato não suportado/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
  });

  test("upload: arquivo > 50 MB é rejeitado e mantém na etapa upload", async ({ page }) => {
    await irParaUpload(page);
    // 51 MB de zeros (cliente valida tamanho antes de chamar o edge function)
    const big = Buffer.alloc(51 * 1024 * 1024, 0);
    await page.setInputFiles("#triagem-media", {
      name: "video-grande.mp4",
      mimeType: "video/mp4",
      buffer: big,
    });
    await expect(page.getByText(/Arquivo muito grande/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
  });

  test("upload: HEIC é aceito como tipo válido pelo cliente", async ({ page }) => {
    await irParaUpload(page);
    // Teste do allowlist do navegador, sem gravar mídia real em Supabase.
    let uploadRequests = 0;
    await page.route("**/api/fn/quiz-upload", async (route) => {
      expect(route.request().method()).toBe("POST");
      expect(route.request().headers()["content-type"]).toContain("multipart/form-data");
      uploadRequests += 1;
      await route.fulfill({ json: { url: "https://example.invalid/qa/foto.heic", path: "qa/foto.heic" } });
    });
    await page.setInputFiles("#triagem-media", {
      name: "foto.heic",
      mimeType: "image/heic",
      buffer: Buffer.from([0, 1, 2, 3]),
    });
    await expect(page.getByRole("list", { name: "Mídias anexadas" }).getByText("foto.heic", { exact: true })).toBeVisible();
    expect(uploadRequests).toBe(1);
    await expect(page.getByText(/Formato não suportado/i)).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
  });

  test("upload: limite de 4 arquivos bloqueia o 5º", async ({ page }) => {
    await irParaUpload(page);
    // Aguarda o draft debounced para evitar sobrescrever o seed logo após criá-lo.
    await expect.poll(() => readDraft(page)).toMatchObject({ step: "upload" });
    // Pré-popula 3 mídias e tenta enviar mais 2 de uma vez (3 + 2 > 4).
    await page.evaluate(() => {
      const raw = window.localStorage.getItem("mds_triagem_draft_v1");
      const draft = raw ? JSON.parse(raw) : {};
      draft.media = Array.from({ length: 3 }).map((_, i) => ({
        url: `https://example.com/m${i}.jpg`,
        name: `m${i}.jpg`,
        size: 1000,
        type: "image/jpeg",
      }));
      draft.step = "upload";
      draft.updatedAt = Date.now();
      window.localStorage.setItem("mds_triagem_draft_v1", JSON.stringify(draft));
    });
    await page.reload();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
    await expect(page.getByRole("list", { name: "Mídias anexadas" }).getByRole("listitem")).toHaveCount(3);
    await page.setInputFiles("#triagem-media", [
      {
        name: "extra-1.jpg",
        mimeType: "image/jpeg",
        buffer: Buffer.from([0, 1, 2, 3]),
      },
      {
        name: "extra-2.jpg",
        mimeType: "image/jpeg",
        buffer: Buffer.from([0, 1, 2, 3]),
      },
    ]);
    await expect(page.getByText(/Máximo de 4 arquivos/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Como gravar o vídeo/i }),
    ).toBeVisible();
  });
});