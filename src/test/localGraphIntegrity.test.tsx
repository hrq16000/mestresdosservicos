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

const collectGraph = (): { graphBlocks: number; nodes: Node[] } => {
  const scripts = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
  const nodes: Node[] = [];
  let graphBlocks = 0;
  for (const s of scripts) {
    const parsed = JSON.parse(s.textContent || "{}") as Node;
    const graph = parsed["@graph"];
    if (Array.isArray(graph)) {
      graphBlocks += 1;
      nodes.push(...(graph as Node[]));
    } else nodes.push(parsed);
  }
  return { graphBlocks, nodes };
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

      const { graphBlocks, nodes } = collectGraph();
      // O template da rota emite exatamente um grafo (@graph). Componentes
      // auxiliares (galeria/depoimentos) só podem acrescentar nós com @id próprio.
      expect(graphBlocks, "deve haver um único @graph por rota").toBe(1);

      const types = typesOf(nodes);
      expect(types).toContain("LocalBusiness");
      expect(types.filter((t) => t === "Service")).toHaveLength(1);
      expect(types.filter((t) => t === "BreadcrumbList")).toHaveLength(1);
      expect(types.filter((t) => t === "FAQPage")).toHaveLength(1);

      // LocalBusiness da rota (#business) + nó sitewide (#localbusiness) são
      // entidades distintas por @id; qualquer repetição de @id é duplicidade.
      const ids = nodes.map((n) => n["@id"]).filter(Boolean) as string[];
      expect(new Set(ids).size, `@id duplicado: ${ids.join(", ")}`).toBe(ids.length);
    });
  }
});
