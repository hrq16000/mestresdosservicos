import { describe, expect, it } from "vitest";
import {
  BAIRROS_FAQS,
  buildBairrosBreadcrumb,
  buildBairrosFaqSchema,
  buildBairrosItemList,
  buildCidadesBreadcrumb,
  buildCidadesFaqSchema,
  buildCidadesItemList,
  dedupedBairros,
} from "@/lib/locationSchemas";

const CITIES_FIXTURE = [
  {
    name: "Curitiba",
    slug: "curitiba",
    href: "/curitiba",
    state: "PR",
    faq: [{ q: "Atendem todos os bairros?", a: "Sim." }],
  },
  {
    name: "Pinhais",
    slug: "pinhais",
    href: "/pinhais",
    state: "PR",
    faq: [{ q: "Atendem todos os bairros?", a: "Sim, mesma equipe." }],
  },
];

const positions = (items: Array<{ position: number }>) => items.map((i) => i.position);

describe("Cidades — schemas", () => {
  it("ItemList: numberOfItems = itemListElement.length, posições sequenciais, URLs únicas", () => {
    const s = buildCidadesItemList(CITIES_FIXTURE);
    expect(s.numberOfItems).toBe(s.itemListElement.length);
    expect(positions(s.itemListElement)).toEqual([1, 2]);
    const urls = s.itemListElement.map((i) => i.url);
    expect(new Set(urls).size).toBe(urls.length);
    urls.forEach((u) => expect(u).toMatch(/^https:\/\/www\.mestredosservicos\.com\.br\//));
  });

  it("BreadcrumbList: 3 níveis, position sequencial, item absoluto", () => {
    const b = buildCidadesBreadcrumb();
    expect(positions(b.itemListElement)).toEqual([1, 2, 3]);
    b.itemListElement.forEach((i: any) =>
      expect(i.item).toMatch(/^https:\/\/www\.mestredosservicos\.com\.br/),
    );
  });

  it("FAQPage: nomes únicos (sufixo de cidade) e texto presente", () => {
    const f = buildCidadesFaqSchema(CITIES_FIXTURE);
    const names = f.mainEntity.map((q: any) => q.name);
    expect(new Set(names).size).toBe(names.length);
    f.mainEntity.forEach((q: any) => {
      expect(q.acceptedAnswer.text.length).toBeGreaterThan(0);
    });
  });
});

describe("Bairros — schemas", () => {
  it("dedupedBairros sem pares (citySlug, bairroSlug) duplicados", () => {
    const keys = dedupedBairros.map((b) => `${b.citySlug}:${b.bairroSlug}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("ItemList: numberOfItems coerente, URLs/âncoras únicas por bairro", () => {
    const s = buildBairrosItemList(dedupedBairros);
    expect(s.numberOfItems).toBe(dedupedBairros.length);
    const urls = s.itemListElement.map((i) => i.url);
    expect(new Set(urls).size).toBe(urls.length);
    urls.forEach((u) =>
      expect(u).toMatch(
        /^https:\/\/www\.mestredosservicos\.com\.br\/[a-z0-9-]+#bairro-[a-z0-9-]+$/,
      ),
    );
    expect(positions(s.itemListElement)).toEqual(
      s.itemListElement.map((_, i) => i + 1),
    );
  });

  it("BreadcrumbList: 3 níveis válidos", () => {
    const b = buildBairrosBreadcrumb();
    expect(positions(b.itemListElement)).toEqual([1, 2, 3]);
  });

  it("FAQPage: perguntas únicas e respostas não vazias", () => {
    const f = buildBairrosFaqSchema();
    expect(f.mainEntity.length).toBe(BAIRROS_FAQS.length);
    const names = f.mainEntity.map((q: any) => q.name);
    expect(new Set(names).size).toBe(names.length);
    f.mainEntity.forEach((q: any) => {
      expect(q.acceptedAnswer.text.length).toBeGreaterThan(10);
    });
  });
});
