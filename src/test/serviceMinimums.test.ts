import { describe, it, expect } from "vitest";
import {
  applyEffectiveMinimum,
  benchDiagnosisCents,
  effectiveMinimumCents,
  estimateTvMount,
} from "@/config/serviceMinimums";

describe("piso efetivo — briefing 31/12/2026", () => {
  it("serviço rápido genérico parte de R$ 99,99", () => {
    expect(effectiveMinimumCents()).toBe(9999);
  });
  it("elétrica fora dos itens rápidos tem mínimo de R$ 300", () => {
    expect(effectiveMinimumCents({ electricalNonQuick: true })).toBe(30000);
  });
  it("emergência e fora do horário têm mínimo de R$ 500", () => {
    expect(effectiveMinimumCents({ emergency: true })).toBe(50000);
    expect(effectiveMinimumCents({ outOfHours: true })).toBe(50000);
  });
  it("vale o maior piso: Colombo R$ 500, Piraquara R$ 300", () => {
    expect(effectiveMinimumCents({ city: "Colombo", electricalNonQuick: true })).toBe(50000);
    expect(effectiveMinimumCents({ city: "Piraquara" })).toBe(30000);
    expect(effectiveMinimumCents({ city: "Piraquara", outOfHours: true })).toBe(50000);
  });
  it("o piso nunca é somado ao cálculo", () => {
    expect(applyEffectiveMinimum(45000, { electricalNonQuick: true })).toBe(45000);
    expect(applyEffectiveMinimum(14999, { electricalNonQuick: true })).toBe(30000);
  });
});

describe("colocar a TV no suporte", () => {
  it('TV 32" de R$ 800: 10% = R$ 80, sobe para o piso de R$ 100', () => {
    expect(estimateTvMount(32, 80000)).toEqual({ status: "estimate", cents: 10000, rate: 0.1, floorApplied: true });
  });
  it('TV 50" de R$ 3.000: 30% = R$ 900', () => {
    expect(estimateTvMount(50, 300000)).toMatchObject({ cents: 90000, rate: 0.3 });
  });
  it('43" ainda é 10%; 44" já é 30%', () => {
    expect(estimateTvMount(43, 200000)).toMatchObject({ cents: 20000 });
    expect(estimateTvMount(44, 200000)).toMatchObject({ cents: 60000 });
  });
  it("sem polegadas ou valor não presume nada", () => {
    expect(estimateTvMount(0, 100000).status).toBe("needs-input");
    expect(estimateTvMount(50, 0).status).toBe("needs-input");
  });
});

describe("diagnóstico de bancada em duas faixas", () => {
  it("item de até R$ 300, fechado, sem tentativa, em 24 h: R$ 99,99", () => {
    expect(benchDiagnosisCents({ newValueCents: 30000 })).toBe(9999);
  });
  it("acima de R$ 300, aberto, com tentativa ou após 24 h: R$ 299,99", () => {
    expect(benchDiagnosisCents({ newValueCents: 30001 })).toBe(29999);
    expect(benchDiagnosisCents({ newValueCents: 20000, opened: true })).toBe(29999);
    expect(benchDiagnosisCents({ newValueCents: 20000, repairAttempted: true })).toBe(29999);
    expect(benchDiagnosisCents({ newValueCents: 20000, over24h: true })).toBe(29999);
  });
  it("TV de qualquer valor cai em R$ 299,99", () => {
    expect(benchDiagnosisCents({ newValueCents: 20000, alwaysFull: true })).toBe(29999);
  });
});
