import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import BairroServicoPage from "@/components/BairroServicoPage";
import { getBairroEntry } from "@/data/bairroServicos";

const ROTAS = [
  "/local/eletricista-batel-curitiba",
  "/local/encanador-centro-curitiba",
  "/local/pintor-agua-verde-curitiba",
  "/local/marido-centro-pinhais-pinhais",
  "/local/cftv-centro-araucaria-araucaria",
];

type Node = Record<string, unknown>;

const collectGraph = (): { blocks: number; nodes: Node[] } => {
  const scripts = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
  const nodes: Node[] = [];
  for (const s of scripts) {
    const parsed = JSON.parse(s.textContent || "{}") as Node;
    const graph = parsed["@graph"];
    if (Array.isArray(graph)) nodes.push(...(graph as Node[]));
    else nodes.push(parsed);
  }
  return { blocks: scripts.length, nodes };
};

const typesOf = (nodes: Node[]) =>
  nodes.flatMap((n) => (Array.isArray(n["@type"]) ? (n["@type"] as string[]) : [n["@type"] as string]));

describe("JSON-LD das páginas /local/* — grafo único e coerente", () => {
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  for (const path of ROTAS) {
    it(`${path} emite um grafo com LocalBusiness, Service e BreadcrumbList sem duplicidade`, async () => {
      const data = getBairroEntry(path);
      expect(data, `entrada ausente para ${path}`).toBeTruthy();

      render(
        <HelmetProvider>
          <MemoryRouter initialEntries={[path]}>
            <BairroServicoPage data={data} />
          </MemoryRouter>
        </HelmetProvider>,
      );

      await waitFor(() => {
        expect(document.head.querySelectorAll('script[type="application/ld+json"]').length).toBeGreaterThan(0);
      });

      const { blocks, nodes } = collectGraph();
      if (blocks !== 1) console.log(JSON.stringify(nodes.map((n) => [n["@type"], n["@id"]])));
      expect(blocks, "deve haver um único bloco JSON-LD por rota").toBe(1);

      const types = typesOf(nodes);
      expect(types).toContain("LocalBusiness");
      expect(types.filter((t) => t === "Service")).toHaveLength(1);
      expect(types.filter((t) => t === "BreadcrumbList")).toHaveLength(1);
      expect(types.filter((t) => t === "FAQPage")).toHaveLength(1);

      const ids = nodes.map((n) => n["@id"]).filter(Boolean) as string[];
      expect(new Set(ids).size, `@id duplicado: ${ids.join(", ")}`).toBe(ids.length);
    });
  }
});
