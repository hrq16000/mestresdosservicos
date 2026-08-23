import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { HelmetProvider } from "@/lib/helmet-compat";
import NeighborhoodPageTemplate from "@/components/NeighborhoodPageTemplate";
import LocationPageTemplate from "@/components/LocationPageTemplate";
import { getLocalFaqs, buildLocalFaqSchema } from "@/data/localFaqs";

const norm = (s: string) => s.replace(/\s+/g, " ").trim();

/** Cada pergunta/resposta do FAQPage precisa existir no DOM visível da mesma página. */
function assertParity(container: HTMLElement, faqs: { q: string; a: string }[]) {
  const schema = buildLocalFaqSchema(faqs);
  expect(schema.mainEntity.length).toBeGreaterThan(0);
  const visible = norm(container.textContent || "");
  for (const entity of schema.mainEntity) {
    expect(visible).toContain(norm(entity.name));
    expect(visible).toContain(norm(entity.acceptedAnswer.text));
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
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/bairro/batel-curitiba"]}>
          <NeighborhoodPageTemplate neighborhood="Batel" city="Curitiba" citySlug="curitiba" />
        </MemoryRouter>
      </HelmetProvider>,
    );
    assertParity(container, getLocalFaqs({ city: "Curitiba", neighborhood: "Batel" }));
  });

  it("página de cidade renderiza todas as perguntas do FAQPage", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/pinhais"]}>
          <LocationPageTemplate city="Pinhais" neighborhoods={["Centro", "Weissópolis"]} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    assertParity(container, getLocalFaqs({ city: "Pinhais" }));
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