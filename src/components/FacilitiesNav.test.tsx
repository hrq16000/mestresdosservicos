import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import FacilitiesNav from "./FacilitiesNav";

vi.mock("@/lib/routePrefetch", () => ({
  prefetchRoute: vi.fn(),
  hasPrefetcher: () => true,
}));

import { prefetchRoute } from "@/lib/routePrefetch";

const renderNav = (currentPath = "/index") =>
  render(
    <MemoryRouter>
      <FacilitiesNav currentPath={currentPath} />
    </MemoryRouter>,
  );

describe("FacilitiesNav — accessibility & prefetch", () => {
  it("expõe landmark <section> nomeado por aria-labelledby", () => {
    renderNav();
    const section = document.getElementById("facilities-nav");
    expect(section).not.toBeNull();
    expect(section?.getAttribute("aria-labelledby")).toBe("facilities-nav-title");
    expect(screen.getByRole("heading", { name: /explore todos os serviços/i })).toBeInTheDocument();
  });

  it("contém um <nav> com label descritivo e lista de links", () => {
    renderNav();
    const nav = screen.getByRole("navigation", { name: /mapa de serviços/i });
    expect(nav).toBeInTheDocument();
    expect(nav.querySelectorAll("a").length).toBeGreaterThan(10);
  });

  it("cada link tem aria-label descritivo e foco visível via classe", () => {
    renderNav();
    const links = screen.getAllByRole("link");
    for (const a of links) {
      expect(a.getAttribute("aria-label")).toBeTruthy();
      expect(a.className).toMatch(/focus-visible:ring/);
    }
  });

  it("dispara prefetchRoute em hover, focus e touchstart", () => {
    renderNav();
    const link = screen.getAllByRole("link")[0];
    fireEvent.mouseEnter(link);
    fireEvent.focus(link);
    fireEvent.touchStart(link);
    const calls = (prefetchRoute as unknown as { mock: { calls: unknown[][] } }).mock.calls;
    expect(calls.length).toBeGreaterThanOrEqual(3);
  });

  it("omite o link da rota corrente para evitar auto-link redundante", () => {
    renderNav("/garantias");
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).not.toContain("/garantias");
  });
});
