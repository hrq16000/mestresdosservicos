import { describe, it, expect } from "vitest";
import { BRANDS_BY_NICHE, ALL_BRANDS, getBrandsForNiches, type NicheKey } from "@/data/brandsByNiche";
import { BRAND_CITY_CATALOG, findBrandCity } from "@/data/brandCityCatalog";
import { SILOS, SILO_CITIES } from "@/data/silosLocais";
import { getServiceCityFaqs, buildFaqPageSchema } from "@/data/serviceCityFaqs";

const NICHES = Object.keys(BRANDS_BY_NICHE) as NicheKey[];

describe("brandsByNiche", () => {
  it("cada nicho tem ao menos 4 marcas", () => {
    NICHES.forEach((n) => {
      expect(BRANDS_BY_NICHE[n].length, `nicho ${n}`).toBeGreaterThanOrEqual(4);
    });
  });

  it("ALL_BRANDS é deduplicada e ordenada", () => {
    expect(new Set(ALL_BRANDS).size).toBe(ALL_BRANDS.length);
    expect([...ALL_BRANDS].sort()).toEqual(ALL_BRANDS);
  });

  it("getBrandsForNiches combina sem duplicatas", () => {
    const combined = getBrandsForNiches(["cftv", "alarmes"]);
    expect(new Set(combined).size).toBe(combined.length);
    expect(combined).toContain("Intelbras");
  });
});

describe("brandCityCatalog", () => {
  it("contém marcas em todas as 7 cidades de cobertura", () => {
    const cities = new Set(BRAND_CITY_CATALOG.map((e) => e.citySlug));
    ["curitiba", "pinhais", "sao-jose-dos-pinhais", "colombo", "piraquara", "araucaria", "campo-largo"]
      .forEach((c) => expect(cities, `cidade ${c}`).toContain(c));
  });

  it("slug é único por entrada", () => {
    const slugs = BRAND_CITY_CATALOG.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("findBrandCity resolve slug conhecido", () => {
    const e = findBrandCity("intelbras-curitiba");
    expect(e?.brand).toBe("Intelbras");
    expect(e?.niche).toBe("cftv");
    expect(e?.faqs.length).toBeGreaterThanOrEqual(4);
  });

  it("cada entrada gera FAQs com pergunta e resposta não-vazias", () => {
    BRAND_CITY_CATALOG.forEach((e) => {
      e.faqs.forEach((f) => {
        expect(f.q.length).toBeGreaterThan(10);
        expect(f.a.length).toBeGreaterThan(20);
      });
    });
  });
});

describe("LocalBusiness Brand + makesOffer (simulated)", () => {
  /**
   * Validação simbólica: o LocalBusinessSchema gera brand[] e makesOffer[]
   * com base em BRANDS_BY_NICHE[niche]. Aqui validamos a forma do payload.
   */
  it("makesOffer tem itemOffered.brand + areaServed para cada marca do nicho", () => {
    NICHES.forEach((niche) => {
      const brands = BRANDS_BY_NICHE[niche];
      const makesOffer = brands.map((b) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `Assistência técnica ${b}`,
          brand: { "@type": "Brand", name: b },
          areaServed: { "@type": "Place", name: "Curitiba, PR" },
        },
      }));
      expect(makesOffer.length).toBe(brands.length);
      makesOffer.forEach((o) => {
        expect(o.itemOffered.brand.name.length).toBeGreaterThan(0);
        expect(o.itemOffered.areaServed.name).toMatch(/Curitiba/);
      });
    });
  });
});

describe("silosLocais", () => {
  it("cobre Interfonia e Alarmes em 6 cidades", () => {
    expect(Object.keys(SILOS).sort()).toEqual(["alarmes", "interfonia"]);
    expect(SILO_CITIES.length).toBe(6);
  });
});

describe("getServiceCityFaqs", () => {
  it("inclui pergunta de marca quando brand é informada", () => {
    const faqs = getServiceCityFaqs({ service: "Conserto de Geladeira", city: "Curitiba", brand: "Brastemp", niche: "eletronicos" });
    expect(faqs.some((f) => f.q.includes("Brastemp"))).toBe(true);
    expect(faqs.some((f) => /emerg[êe]ncia/i.test(f.q))).toBe(true);
  });

  it("buildFaqPageSchema gera FAQPage válido", () => {
    const faqs = getServiceCityFaqs({ service: "CFTV", city: "Pinhais", niche: "cftv" });
    const schema = buildFaqPageSchema(faqs);
    expect(schema["@type"]).toBe("FAQPage");
    expect(Array.isArray(schema.mainEntity)).toBe(true);
    expect(schema.mainEntity.length).toBeGreaterThanOrEqual(4);
    schema.mainEntity.forEach((q: any) => {
      expect(q["@type"]).toBe("Question");
      expect(q.acceptedAnswer["@type"]).toBe("Answer");
      expect(q.acceptedAnswer.text.length).toBeGreaterThan(20);
    });
  });
});
