import { describe, it, expect } from "vitest";
import { buildTVServiceSchema } from "@/components/TVRepairSchema";

describe("TVRepairSchema (Rich Results sanity)", () => {
  const s = buildTVServiceSchema();

  it("é um Service válido com provider LocalBusiness", () => {
    expect(s["@type"]).toBe("Service");
    expect(s.provider["@type"]).toBe("LocalBusiness");
    expect(s.provider.telephone).toMatch(/\+55/);
    expect(s.provider.address.addressCountry).toBe("BR");
  });

  it("areaServed cobre Curitiba e RM principais", () => {
    const names = (s.areaServed as Array<{ name: string }>).map((a) => a.name);
    ["Curitiba", "São José dos Pinhais", "Pinhais"].forEach((c) =>
      expect(names).toContain(c),
    );
  });

  it("offers tem preço inicial em BRL", () => {
    expect(s.offers.priceCurrency).toBe("BRL");
    expect(Number(s.offers.price)).toBeGreaterThan(0);
  });

  it("aggregateRating tem nota e número de avaliações", () => {
    expect(Number(s.provider.aggregateRating.ratingValue)).toBeGreaterThanOrEqual(4);
    expect(Number(s.provider.aggregateRating.reviewCount)).toBeGreaterThan(0);
  });
});
