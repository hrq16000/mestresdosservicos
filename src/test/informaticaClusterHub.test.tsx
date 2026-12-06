import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import InformaticaClusterLinks, { INFORMATICA_CLUSTER } from "@/components/InformaticaClusterLinks";

function routeFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? routeFiles(file) : entry.isFile() && /\.tsx?$/.test(file) ? [file] : [];
  });
}

const declaredRoutes = new Set(routeFiles("src/routes").flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(/createFileRoute\s*\(\s*["']([^"']+)["']/g)]
    .map((match) => match[1]),
));

describe("hub do cluster de informática", () => {
  it("todos os itens têm destino interno declarado", () => {
    for (const item of INFORMATICA_CLUSTER) {
      expect(item.to.startsWith("/")).toBe(true);
      expect(item.label.trim().length).toBeGreaterThan(0);
      expect(item.alt.trim().length).toBeGreaterThan(0);
    }
  });

  it("nenhum destino aponta para rota inexistente", () => {
    for (const item of INFORMATICA_CLUSTER) {
      expect(declaredRoutes.has(item.to), `rota ausente: ${item.to}`).toBe(true);
    }
  });

  it("não renderiza cards sem href (nada clicável sem destino)", () => {
    render(
      <MemoryRouter>
        <InformaticaClusterLinks limit={20} />
      </MemoryRouter>,
    );
    const links = screen.getAllByRole("link");
    expect(links.length).toBe(INFORMATICA_CLUSTER.length);
    for (const link of links) {
      expect(link.getAttribute("href")).toBeTruthy();
    }
  });

  it("remove a rota atual da lista para evitar autolink", () => {
    render(
      <MemoryRouter>
        <InformaticaClusterLinks currentPath="/informatica-curitiba" limit={20} />
      </MemoryRouter>,
    );
    expect(
      screen.queryAllByRole("link").some((l) => l.getAttribute("href") === "/informatica-curitiba"),
    ).toBe(false);
  });
});