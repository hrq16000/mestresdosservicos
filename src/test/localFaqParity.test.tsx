import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";
import LocationPageTemplate from "@/components/LocationPageTemplate";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

function collectFaqSchemas(helmetContext: any) {
  const html: string = helmetContext.helmet?.script?.toString() || "";
  const matches = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  return matches
    .map((m) => {
      try {
        return JSON.parse(m[1]);
      } catch {
        return {};
      }
    })
    .filter((j: any) => j["@type"] === "FAQPage");
}

function assertParity(container: HTMLElement, helmetContext: any) {
  const schemas = collectFaqSchemas(helmetContext);
  expect(schemas.length).toBeGreaterThan(0);
  const visible = norm(container.textContent || "");
  for (const schema of schemas) {
    for (const entity of schema.mainEntity) {
      expect(visible).toContain(norm(entity.name));
      expect(visible).toContain(norm(entity.acceptedAnswer.text));
    }
  }
}

describe("FAQ localizada — paridade 1:1 entre JSON-LD e conteúdo visível", () => {
  it("gera FAQ para qualquer bairro/cidade", () => {
    const faqs = getLocalFaqs({ city: "Colombo", neighborhood: "Maracanã" });
    expect(faqs.length).toBeGreaterThanOrEqual(6);
    faqs.forEach((f) => {
      expect(f.q).toContain("Maracanã");
    });
    const schema = buildLocalFaqSchema(faqs);
    expect(schema.mainEntity).toHaveLength(faqs.length);
  });

  it("página de bairro renderiza todas as perguntas do FAQPage", () => {
    const helmetContext: any = {};
    const { container } = render(
      <HelmetProvider context={helmetContext}>
        <MemoryRouter initialEntries={["/bairro/batel-curitiba"]}>
          <NeighborhoodPageTemplate neighborhood="Batel" city="Curitiba" citySlug="curitiba" />
        </MemoryRouter>
      </HelmetProvider>,
    );
    assertParity(container, helmetContext);
  });

  it("página de cidade renderiza todas as perguntas do FAQPage", () => {
    const helmetContext: any = {};
    const { container } = render(
      <HelmetProvider context={helmetContext}>
        <MemoryRouter initialEntries={["/pinhais"]}>
          <LocationPageTemplate city="Pinhais" neighborhoods={["Centro", "Weissópolis"]} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    assertParity(container, helmetContext);
  });

  it("páginas locais exibem fotos reais com alt localizado", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/bairro/batel-curitiba"]}>
          <NeighborhoodPageTemplate neighborhood="Batel" city="Curitiba" citySlug="curitiba" />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const imgs = Array.from(container.querySelectorAll("img")).filter((i) =>
      (i.getAttribute("alt") || "").includes("Batel, Curitiba"),
    );
    expect(imgs.length).toBeGreaterThanOrEqual(6);
  });
});