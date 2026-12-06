import { describe, expect, it } from "vitest";
import { firstMissingQuizField, hasRequestDescription, joinRequestSections } from "@/lib/quizRequestQuality";

const complete = { service: true, problem: true, urgency: true, propertyType: true, city: true, neighborhood: true };
describe("qualidade do pedido", () => {
  it("exige detalhes mesmo com categoria escolhida", () => {
    expect(hasRequestDescription("   ")).toBe(false);
    expect(hasRequestDescription("Passar 2 a 4 cabos CAT6")).toBe(true);
    expect(firstMissingQuizField({ ...complete, problem: false })).toEqual({ field: "problem", step: 1 });
  });
  it("retorna à etapa correta sem assumir imóvel ou urgência", () => {
    expect(firstMissingQuizField({ ...complete, urgency: false })).toEqual({ field: "urgency", step: 2, substep: 0 });
    expect(firstMissingQuizField({ ...complete, city: false })).toEqual({ field: "city", step: 2, substep: 1 });
    expect(firstMissingQuizField(complete)).toBeNull();
  });
  it("agrupa somente dados operacionais", () => {
    expect(joinRequestSections([["*Pedido*", "CAT6", ""], ["", ""], ["*Local*", "Curitiba"]])).toBe("*Pedido*\nCAT6\n\n*Local*\nCuritiba");
  });
});
