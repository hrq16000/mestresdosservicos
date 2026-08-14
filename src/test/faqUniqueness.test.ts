import { describe, expect, it } from "vitest";
import { HUB_FAQS } from "@/data/hubFaqs";
import { pillarContent } from "@/data/pillarServices";
import { getLocalFaqs } from "@/data/localFaqs";
import { getServiceCityFaqs } from "@/data/serviceCityFaqs";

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

describe("JSON-LD FAQPage por serviço", () => {
  const SERVICES = ["Eletricista", "Encanador", "Pintor", "Informática", "CFTV", "Marido de Aluguel"];
  const CITY = "Curitiba";

  it("cada serviço gera um conjunto de perguntas único (sem colisão total entre serviços)", () => {
    const signatures = new Map<string, string>();
    for (const service of SERVICES) {
      const faqs = getLocalFaqs({ city: CITY, service });
      expect(faqs.length, `FAQ vazia para ${service}`).toBeGreaterThanOrEqual(3);
      const sig = faqs.map((f) => normalize(f.q)).join("||");
      if (signatures.has(sig)) {
        expect.fail(`FAQPage idêntica entre ${signatures.get(sig)} e ${service} — JSON-LD duplicado`);
      }
      signatures.set(sig, service);
    }
  });

  it("não repete perguntas dentro do mesmo FAQPage (local e serviço+cidade)", () => {
    const sets = [
      ...SERVICES.map((service) => ({
        label: `local:${service}`,
        faqs: getLocalFaqs({ city: CITY, service }),
      })),
      ...SERVICES.map((service) => ({
        label: `servico-cidade:${service}`,
        faqs: getServiceCityFaqs({ service, city: CITY }),
      })),
    ];
    for (const { label, faqs } of sets) {
      const seen = new Set<string>();
      for (const f of faqs) {
        const q = normalize(f.q);
        expect(seen.has(q), `pergunta duplicada dentro de ${label}: "${f.q}"`).toBe(false);
        seen.add(q);
      }
    }
  });

  it("FAQ de hub não colide com a FAQ localizada gerada por serviço", () => {
    const hubQuestions = new Set(
      Object.values(HUB_FAQS).flatMap((faqs) => faqs.map((f) => normalize(f.q))),
    );
    for (const service of SERVICES) {
      for (const f of getLocalFaqs({ city: CITY, service })) {
        expect(
          hubQuestions.has(normalize(f.q)),
          `FAQ localizada de ${service} repete pergunta de hub: "${f.q}"`,
        ).toBe(false);
      }
    }
  });
});
