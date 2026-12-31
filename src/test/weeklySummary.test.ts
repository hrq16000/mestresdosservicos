import { describe, expect, it } from "vitest";
import { aggregateWeeklyGroups, type WeeklyRequestGroup } from "@/lib/weeklySummary";

const group = (categoria: string, urgencia: string, cidade: string, total: number): WeeklyRequestGroup => ({
  week_start: "2026-12-28",
  categoria,
  urgencia,
  cidade,
  total,
});

describe("aggregateWeeklyGroups", () => {
  it("soma cada dimensão sem duplicar o total das combinações", () => {
    const result = aggregateWeeklyGroups([
      group("Elétrica", "Hoje", "Curitiba", 2),
      group("Elétrica", "Esta semana", "Colombo", 1),
      group("Pintura", "Hoje", "Curitiba", 3),
    ]);

    expect(result.total).toBe(6);
    expect(result.categories).toEqual([
      { label: "Elétrica", total: 3 },
      { label: "Pintura", total: 3 },
    ]);
    expect(result.urgencies).toEqual([
      { label: "Hoje", total: 5 },
      { label: "Esta semana", total: 1 },
    ]);
    expect(result.cities).toEqual([
      { label: "Curitiba", total: 5 },
      { label: "Colombo", total: 1 },
    ]);
  });

  it("substitui o rótulo antigo de orçamento por estimativa de valor", () => {
    const result = aggregateWeeklyGroups([group("Elétrica", "Sem pressa, só orçamento", "Curitiba", 1)]);
    expect(result.urgencies).toEqual([{ label: "Sem urgência, estimativa de valor", total: 1 }]);
  });

  it("mantém o estado vazio quando não há solicitações", () => {
    expect(aggregateWeeklyGroups([])).toEqual({ total: 0, categories: [], urgencies: [], cities: [] });
  });
});
