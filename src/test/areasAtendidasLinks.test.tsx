import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { HelmetProvider } from "@/lib/helmet-compat";
import AreasAtendidas from "@/pages/AreasAtendidas";
import { bairroInternalPath, allBairroInternalPaths } from "@/data/areaLinks";

type LdNode = { "@type": string };
type LdBlock = { "@graph"?: LdNode[] } & LdNode;

const renderPage = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/areas-atendidas"]}>
        <AreasAtendidas />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("/areas-atendidas — links internos e JSON-LD", () => {
  it("renderiza âncoras reais para bairros com página indexável", () => {
    renderPage();
    const links = screen.getAllByTestId("bairro-page-link");
    expect(links.length).toBeGreaterThan(10);
    for (const a of links) {
      expect(a.tagName).toBe("A");
      expect(a.getAttribute("href")).toMatch(/^\/(bairro|local)\//);
    }
  });

  it("não gera destinos duplicados entre bairros", () => {
    renderPage();
    const hrefs = screen.getAllByTestId("bairro-page-link").map((a) => a.getAttribute("href"));
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("prefere a página curada quando ela existe", () => {
    expect(bairroInternalPath("curitiba", "Batel")).toBe("/bairro/batel-curitiba");
    expect(bairroInternalPath("curitiba", "Bacacheri")).toBe("/local/marido-bacacheri-curitiba");
    expect(bairroInternalPath("curitiba", "Bairro Inexistente XPTO")).toBeNull();
  });

  it("todas as URLs linkadas são únicas no manifesto", () => {
    const all = allBairroInternalPaths();
    expect(new Set(all).size).toBe(all.length);
  });

  it("emite SEO SSR e FAQ hidratado sem FAQPage/BreadcrumbList duplicados", async () => {
    renderPage();
    let blocks: LdBlock[] = [];
    await waitFor(() => {
      blocks = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
        JSON.parse(s.textContent || "{}") as LdBlock,
      );
      expect(blocks.length).toBe(2);
      expect(blocks.flatMap((b) => (b["@graph"] ?? [b]).map((n) => n["@type"]))).toContain("FAQPage");
    });
    const types = blocks.flatMap((b) => (b["@graph"] ?? [b]).map((n) => n["@type"]));
    const ssr = [...document.body.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const b = JSON.parse(s.textContent || "{}") as LdBlock;
      return (b["@graph"] ?? [b]).map((n) => n["@type"]);
    });
    expect(ssr.filter((t) => t === "BreadcrumbList")).toHaveLength(1);
    expect(ssr.filter((t) => t === "ItemList")).toHaveLength(2);
    expect(types.filter((t) => t === "FAQPage")).toHaveLength(1);
    expect(types.filter((t) => t === "BreadcrumbList")).toHaveLength(1);
    expect(types.filter((t) => t === "LocalBusiness")).toHaveLength(0);
    expect(types.filter((t) => t === "ItemList")).toHaveLength(2);
  });
});