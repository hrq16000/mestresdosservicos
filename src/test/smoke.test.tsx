import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { HelmetProvider } from "@/lib/helmet-compat";
import Index from "@/pages/Index";

describe("smoke — app renders and hydrates critical shell", () => {
  it("renders Index route with header and main region", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/"]}>
          <Index />
        </MemoryRouter>
      </HelmetProvider>,
    );
    // Header presence: Mestre dos Serviços aparece no cabeçalho.
    const brand = screen.getAllByText(/Mestre dos Serviços/i);
    expect(brand.length).toBeGreaterThan(0);
    expect(document.querySelector("main")).toBeTruthy();
  });
});