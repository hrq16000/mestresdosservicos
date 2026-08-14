import { describe, expect, it } from "vitest";
import { HUB_FAQS } from "@/data/hubFaqs";
import { pillarContent } from "@/data/pillarServices";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();

describe("FAQ por serviço", () => {
  it("cada hub tem no mínimo 4 perguntas", () => {
    for (const [key, faqs] of Object.entries(HUB_FAQS)) {
      expect(faqs.length, `hub ${key}`).toBeGreaterThanOrEqual(4);
      for (const f of faqs) {
        expect(f.q.length, `pergunta curta em ${key}`).toBeGreaterThan(15);
        expect(f.a.length, `resposta curta em ${key}: ${f.q}`).toBeGreaterThan(80);
      }
    }
  });

  it("não repete perguntas entre hubs", () => {
    const seen = new Map<string, string>();
    for (const [key, faqs] of Object.entries(HUB_FAQS)) {
      for (const f of faqs) {
        const n = normalize(f.q);
        expect(seen.has(n), `pergunta duplicada entre ${seen.get(n)} e ${key}: "${f.q}"`).toBe(false);
        seen.set(n, key);
      }
    }
  });

  it("não repete perguntas entre hubs e pilares de serviço", () => {
    const hubQuestions = new Set(
      Object.values(HUB_FAQS).flatMap((faqs) => faqs.map((f) => normalize(f.q))),
    );
    for (const [key, content] of Object.entries(pillarContent)) {
      for (const f of content.faqs ?? []) {
        const q = normalize((f as { question?: string; q?: string }).question ?? (f as { q?: string }).q ?? "");
        if (!q) continue;
        expect(hubQuestions.has(q), `pilar ${key} repete pergunta de hub: "${q}"`).toBe(false);
      }
    }
  });

  it("não repete perguntas entre pilares de serviço diferentes", () => {
    const seen = new Map<string, string>();
    for (const [key, content] of Object.entries(pillarContent)) {
      for (const f of content.faqs ?? []) {
        const q = normalize((f as { question?: string; q?: string }).question ?? (f as { q?: string }).q ?? "");
        if (!q) continue;
        if (seen.has(q)) {
          expect.fail(`pergunta repetida entre pilares ${seen.get(q)} e ${key}: "${q}"`);
        }
        seen.set(q, key);
      }
    }
  });
});
