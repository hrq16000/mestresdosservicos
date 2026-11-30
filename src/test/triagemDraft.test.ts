import { afterEach, describe, expect, it } from "vitest";
import { emptyTriagemDraft, loadTriagemDraft, saveTriagemDraft, clearTriagemDraft } from "@/lib/triagemDraft";

describe("rascunho da triagem — estado SSR e retomada", () => {
  afterEach(() => clearTriagemDraft());

  it("mantém o primeiro render vazio mesmo com um rascunho válido armazenado", () => {
    saveTriagemDraft({
      step: "aceite",
      form: { nome: "Teste QA", telefone: "41000000000", equipamento: "TV", defeito: "Não liga após queda de energia" },
      accept1: true,
    });
    expect(emptyTriagemDraft()).toMatchObject({ step: "gate", updatedAt: 0, accept1: false, form: { nome: "" } });
    expect(loadTriagemDraft()).toMatchObject({ step: "aceite", accept1: true, form: { nome: "Teste QA" } });
  });

  it("retorna coleções independentes para cada render", () => {
    const one = emptyTriagemDraft();
    one.form.nome = "Apenas QA";
    one.media.push({ url: "https://example.invalid/foto.jpg", name: "foto.jpg", size: 1, type: "image/jpeg" });
    expect(emptyTriagemDraft().form.nome).toBe("");
    expect(emptyTriagemDraft().media).toEqual([]);
  });

  it("preserva a expiração de 24 horas e não ressuscita o rascunho expirado", () => {
    localStorage.setItem("mds_triagem_draft_v1", JSON.stringify({
      ...emptyTriagemDraft(), step: "aceite", updatedAt: Date.now() - 25 * 60 * 60 * 1000,
    }));
    expect(loadTriagemDraft().step).toBe("gate");
    expect(localStorage.getItem("mds_triagem_draft_v1")).toBeNull();
  });
});
