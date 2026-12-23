import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, waitFor } from "@testing-library/react";
import { HelmetProvider } from "@/lib/helmet-compat";
import { MemoryRouter } from "@/lib/router-compat";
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

const PAGE_TYPES = ["Service", "BreadcrumbList", "FAQPage"];

const collectGraph = (): { pageBlocks: number; nodes: Node[] } => {
  const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
  const nodes: Node[] = [];
  let pageBlocks = 0;
  for (const s of scripts) {
    const parsed = JSON.parse(s.textContent || "{}") as Node;
    const graph = parsed["@graph"];
    const blockNodes = Array.isArray(graph) ? (graph as Node[]) : [parsed];
    const blockTypes = blockNodes.flatMap((n) =>
      Array.isArray(n["@type"]) ? (n["@type"] as string[]) : [n["@type"] as string],
    );
    if (blockTypes.some((t) => PAGE_TYPES.includes(t))) pageBlocks += 1;
    nodes.push(...blockNodes);
  }
  return { pageBlocks, nodes };
};

const typesOf = (nodes: Node[]) =>
  nodes.flatMap((n) => (Array.isArray(n["@type"]) ? (n["@type"] as string[]) : [n["@type"] as string]));

describe("JSON-LD das páginas /local/* — grafos SSR e hidratado coerentes", () => {
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  for (const path of ROTAS) {
    it(`${path} emite LocalBusiness, Service e BreadcrumbList sem duplicidade`, async () => {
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
        const { pageBlocks, nodes } = collectGraph();
        // Breadcrumb é SSR no body. Service/FAQ permanecem no head hidratado.
        expect(pageBlocks, "um bloco de breadcrumb SSR e um bloco comercial/FAQ").toBe(2);
        expect(typesOf(nodes)).toContain("Service");
      });
      const { nodes } = collectGraph();
      const ssrScripts = [...document.body.querySelectorAll('script[type="application/ld+json"]')];
      expect(ssrScripts.filter((script) => JSON.parse(script.textContent || "{}")["@type"] === "BreadcrumbList")).toHaveLength(1);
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
