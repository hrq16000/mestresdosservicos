import { describe, expect, it } from "vitest";
import { estimateKitchen, newKitchenDraft } from "@/lib/kitchenQuote";
import { estimateInformatica } from "@/config/informaticaPricing";
import { benchDiagnosisCents } from "@/config/serviceMinimums";

describe("cozinha — regra final do proprietário", () => {
  it.each([[1, 25000], [2, 50000], [3, 70000], [4, 90000], [5, 110000]])("%i módulos térreos = %i centavos", (ground, cents) => {
    expect(estimateKitchen({ ...newKitchenDraft(), ground })).toMatchObject({ status: "estimate", cents });
  });
  it("aéreo de 2 portas = 250; com vão = 350", () => {
    expect(estimateKitchen({ ...newKitchenDraft(), aerialDoors: 2 })).toMatchObject({ cents: 25000 });
    expect(estimateKitchen({ ...newKitchenDraft(), aerialDoors: 2, gaps: 1 })).toMatchObject({ cents: 35000 });
  });
  it("cada par de portas aéreas custa 250, inclusive par incompleto", () => {
    expect(estimateKitchen({ ...newKitchenDraft(), aerialDoors: 3 })).toMatchObject({ cents: 50000 });
  });
  it("gavetas telescópicas 100; trilho e sem telescópica 50 cada", () => {
    expect(estimateKitchen({ ...newKitchenDraft(), telescopic: 1 })).toMatchObject({ cents: 10000 });
    expect(estimateKitchen({ ...newKitchenDraft(), rail: 1 })).toMatchObject({ cents: 5000 });
    expect(estimateKitchen({ ...newKitchenDraft(), simple: 1 })).toMatchObject({ cents: 5000 });
  });
  it("não calcula escopo inválido ou térreo com mais de 2 portas", () => {
    expect(estimateKitchen({ ...newKitchenDraft(), ground: -1 }).status).toBe("invalid");
    expect(estimateKitchen({ ...newKitchenDraft(), ground: 2, groundMaxDoors: 3 }).status).toBe("manual");
    expect(estimateKitchen(newKitchenDraft()).status).toBe("empty");
  });
});
describe("informática — tetos confirmados de 299,99 e 599,99", () => {
  it.each([20, 60, 105, 120])("pacote previamente combinado é fixo aos %i minutos", minutes => {
    expect(estimateInformatica(minutes, "pack2h")).toBe(29999);
  });
  it.each([[1,9999], [20,9999], [21,19999], [60,29999], [120,59999]])("avulso %i minutos = %i centavos", (minutes, cents) => {
    expect(estimateInformatica(minutes, "avulso")).toBe(cents);
  });
  it("não estima sessão de mais de 2h ou duração inválida", () => {
    expect(estimateInformatica(121, "avulso")).toBeNull();
    expect(estimateInformatica(121, "pack2h")).toBeNull();
    expect(estimateInformatica(0, "avulso")).toBeNull();
  });
});
describe("diagnóstico", () => {
  it("até 24h após coleta 99,99, depois 299,99", () => {
    expect(benchDiagnosisCents({ newValueCents: 30000, over24h: false })).toBe(9999);
    expect(benchDiagnosisCents({ newValueCents: 30000, over24h: true })).toBe(29999);
  });
});