import { describe, it, expect } from "vitest";
import { constructionCategories } from "@/data/constructionCategories";
import { constructionBairros } from "@/data/constructionBairros";

const ORIGIN = "https://mestredosservicos.com.br";

const buildArticle = (cat: typeof constructionCategories[number]) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: cat.h1,
  image: [cat.heroImage, ...cat.galleryImages.map((g) => g.src)],
  description: cat.metaDescription,
  mainEntityOfPage: `${ORIGIN}/construcao/${cat.slug}`,
});

const buildService = (cat: typeof constructionCategories[number]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: cat.serviceName,
  description: cat.metaDescription,
  url: `${ORIGIN}/construcao/${cat.slug}`,
  offers: { "@type": "Offer", price: "99.99", priceCurrency: "BRL" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: 4 },
});

const buildFAQ = (cat: typeof constructionCategories[number]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: cat.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

const buildBreadcrumb = (cat: typeof constructionCategories[number], bairro?: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: ORIGIN },
    { "@type": "ListItem", position: 2, name: "Construção", item: `${ORIGIN}/construcao` },
    { "@type": "ListItem", position: 3, name: cat.serviceName, item: `${ORIGIN}/construcao/${cat.slug}` },
    ...(bairro ? [{ "@type": "ListItem", position: 4, name: bairro, item: `${ORIGIN}/construcao/${cat.slug}/${bairro}` }] : []),
  ],
});

const buildItemList = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: constructionCategories.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.serviceName,
    url: `${ORIGIN}/construcao/${c.slug}`,
  })),
});

const isValidJsonLd = (obj: any) => {
  expect(obj["@context"]).toBe("https://schema.org");
  expect(typeof obj["@type"]).toBe("string");
  expect(() => JSON.parse(JSON.stringify(obj))).not.toThrow();
};

describe("Construção: JSON-LD", () => {
  it("possui ao menos 8 categorias e 30 bairros", () => {
    expect(constructionCategories.length).toBeGreaterThanOrEqual(8);
    expect(constructionBairros.length).toBeGreaterThanOrEqual(30);
  });

  it("ItemList do hub é válido", () => {
    const il = buildItemList();
    isValidJsonLd(il);
    expect(il.itemListElement.length).toBe(constructionCategories.length);
    il.itemListElement.forEach((it) =>
      expect(it.url).toMatch(/^https:\/\/mestredosservicos\.com\.br\/construcao\/[a-z0-9-]+$/)
    );
  });

  describe.each(constructionCategories)("$serviceName", (cat) => {
    it("Article válido", () => {
      const a = buildArticle(cat);
      isValidJsonLd(a);
      expect(a.headline.length).toBeGreaterThan(5);
      expect(a.image.length).toBeGreaterThanOrEqual(2);
    });
    it("Service com Offer e AggregateRating", () => {
      const s = buildService(cat);
      isValidJsonLd(s);
      expect(s.offers.price).toBe("99.99");
      expect(Number(s.aggregateRating.ratingValue)).toBeGreaterThanOrEqual(1);
      expect(s.aggregateRating.reviewCount).toBeGreaterThanOrEqual(1);
    });
    it("FAQPage com >=3 perguntas", () => {
      const f = buildFAQ(cat);
      isValidJsonLd(f);
      expect(f.mainEntity.length).toBeGreaterThanOrEqual(3);
      f.mainEntity.forEach((q) => {
        expect(q.name.length).toBeGreaterThan(3);
        expect(q.acceptedAnswer.text.length).toBeGreaterThan(10);
      });
    });
    it("BreadcrumbList categoria 3 níveis", () => {
      const b = buildBreadcrumb(cat);
      isValidJsonLd(b);
      expect(b.itemListElement.length).toBe(3);
      b.itemListElement.forEach((it, i) => expect(it.position).toBe(i + 1));
    });
  });
});

describe("Construção: BreadcrumbList por bairro", () => {
  const samples = constructionCategories.flatMap((c) => [
    { c, b: constructionBairros[0] },
    { c, b: constructionBairros[constructionBairros.length - 1] },
  ]);

  it.each(samples)("$c.serviceName em $b.bairro", ({ c, b }) => {
    const bb = buildBreadcrumb(c, b.slug);
    isValidJsonLd(bb);
    expect(bb.itemListElement.length).toBe(4);
    expect(bb.itemListElement[3].item).toBe(`${ORIGIN}/construcao/${c.slug}/${b.slug}`);
  });

  it("todos os bairros têm slug kebab-case e cidade válida", () => {
    constructionBairros.forEach((b) => {
      expect(b.slug).toMatch(/^[a-z0-9-]+$/);
      expect(["Curitiba", "São José dos Pinhais"]).toContain(b.cidade);
    });
  });
});
