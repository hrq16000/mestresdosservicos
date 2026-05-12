import { describe, it, expect } from "vitest";
import { isHojeAvailableBrasilia } from "@/lib/urgencyWindow";

/**
 * Helper: cria um Date que, quando formatado em America/Sao_Paulo, retorna
 * exatamente a hora desejada. Usa offset fixo -03:00 (Brasília não tem mais DST
 * desde 2019), o que torna o teste determinístico independente do TZ do CI.
 */
const brasiliaAt = (hour: number, minute = 0) => {
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  return new Date(`2026-05-12T${hh}:${mm}:00-03:00`);
};

describe("isHojeAvailableBrasilia", () => {
  it("oculta antes das 06h (madrugada)", () => {
    expect(isHojeAvailableBrasilia(brasiliaAt(0))).toBe(false);
    expect(isHojeAvailableBrasilia(brasiliaAt(5, 59))).toBe(false);
  });

  it("disponível a partir das 06h", () => {
    expect(isHojeAvailableBrasilia(brasiliaAt(6, 0))).toBe(true);
    expect(isHojeAvailableBrasilia(brasiliaAt(9, 30))).toBe(true);
    expect(isHojeAvailableBrasilia(brasiliaAt(12, 0))).toBe(true);
    expect(isHojeAvailableBrasilia(brasiliaAt(15, 59))).toBe(true);
  });

  it("oculta a partir das 16h (fim do expediente prioritário)", () => {
    expect(isHojeAvailableBrasilia(brasiliaAt(16, 0))).toBe(false);
    expect(isHojeAvailableBrasilia(brasiliaAt(18, 30))).toBe(false);
    expect(isHojeAvailableBrasilia(brasiliaAt(23, 59))).toBe(false);
  });

  it("converte corretamente um instante UTC de outro fuso", () => {
    // 19:00 UTC = 16:00 em Brasília → deve estar oculto
    expect(isHojeAvailableBrasilia(new Date("2026-05-12T19:00:00Z"))).toBe(false);
    // 18:59 UTC = 15:59 em Brasília → ainda visível
    expect(isHojeAvailableBrasilia(new Date("2026-05-12T18:59:00Z"))).toBe(true);
    // 09:00 UTC = 06:00 em Brasília → primeiro horário disponível
    expect(isHojeAvailableBrasilia(new Date("2026-05-12T09:00:00Z"))).toBe(true);
    // 08:59 UTC = 05:59 em Brasília → ainda oculto
    expect(isHojeAvailableBrasilia(new Date("2026-05-12T08:59:00Z"))).toBe(false);
  });
});