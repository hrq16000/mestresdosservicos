import { describe, it, expect } from "vitest";
import { formatInstallationCents } from "@/lib/installationQuote";
import {
  cityMinimumCents,
  applyCityMinimum,
  cityHasNoEmergency,
  cityMinimumNotice,
  OUT_OF_HOURS_MINIMUM_CENTS,
} from "@/config/cityMinimums";

const fmt = (c: number) => formatInstallationCents(c);

describe("mínimos por cidade — briefing 31/12/2026", () => {
  it("Colombo tem mínimo de R$ 500 para qualquer serviço", () => {
    expect(cityMinimumCents("Colombo")).toBe(50000);
    expect(applyCityMinimum(9999, "Colombo")).toBe(50000);
    expect(applyCityMinimum(50000, "Colombo")).toBe(50000);
  });

  it("Piraquara tem mínimo de R$ 300", () => {
    expect(cityMinimumCents("Piraquara")).toBe(30000);
    expect(applyCityMinimum(9999, "Piraquara")).toBe(30000);
  });

  it("demais cidades não têm piso próprio", () => {
    expect(cityMinimumCents("Curitiba")).toBe(0);
    expect(applyCityMinimum(9999, "Curitiba")).toBe(9999);
  });

  it("reconhece a cidade com ou sem acento e em qualquer caixa", () => {
    expect(cityMinimumCents("PIRAQUARA")).toBe(30000);
    expect(cityMinimumCents(" São José dos Pinhais ")).toBe(0);
  });

  it("Colombo e Piraquara não têm emergência", () => {
    expect(cityHasNoEmergency("Colombo")).toBe(true);
    expect(cityHasNoEmergency("piraquara")).toBe(true);
    expect(cityHasNoEmergency("Curitiba")).toBe(false);
  });

  it("avisa o visitante quando o valor sobe para o piso da cidade", () => {
    expect(cityMinimumNotice(9999, "Colombo", fmt)?.replace(/\u00a0/g, " ")).toContain("R$ 500,00");
    expect(cityMinimumNotice(50000, "Colombo", fmt)).toBeNull();
  });

  it("fora do horário comercial o piso é R$ 500", () => {
    expect(OUT_OF_HOURS_MINIMUM_CENTS).toBe(50000);
  });
});
