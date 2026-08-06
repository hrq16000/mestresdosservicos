import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CityQuickChips from "./CityQuickChips";

describe("CityQuickChips", () => {
  beforeEach(() => {
    (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
    localStorage.clear();
    // trackClick só dispara com consentimento de analytics (LGPD).
    localStorage.setItem("mds_consent", "granted");
  });

  it("renderiza chips das 4 cidades-foco e dispara dataLayer com city/neighborhood", () => {
    render(<CityQuickChips />);

    const targets = [
      { label: "Curitiba", city: "Curitiba", bairro: undefined },
      { label: "São José dos Pinhais", city: "São José dos Pinhais", bairro: undefined },
      { label: "Pinhais", city: "Pinhais", bairro: undefined },
      { label: "Piraquara", city: "Piraquara", bairro: undefined },
      { label: "Centro (Pinhais)", city: "Pinhais", bairro: "Centro" },
      { label: "Centro (Piraquara)", city: "Piraquara", bairro: "Centro" },
      { label: "Afonso Pena (SJP)", city: "São José dos Pinhais", bairro: "Afonso Pena" },
      { label: "Batel", city: "Curitiba", bairro: "Batel" },
    ];

    for (const t of targets) {
      const link = screen.getByText(t.label).closest("a") as HTMLAnchorElement;
      expect(link).toBeTruthy();
      const url = new URL(link.href);
      expect(url.hostname).toBe("wa.me");
      expect(url.pathname).toBe("/5541997452053");
      const text = url.searchParams.get("text") || "";
      const where = t.bairro ? `${t.bairro}, ${t.city}` : t.city;
      expect(text).toContain(where);
      expect(text).toContain("R$ 99,99");
    }

    // Disparo de tracking
    const link = screen.getByText("Curitiba").closest("a") as HTMLAnchorElement;
    fireEvent.click(link);
    const dl = (window as unknown as { dataLayer: Array<Record<string, unknown>> }).dataLayer;
    const evt = dl.find((e) => e.event === "whatsapp_click");
    expect(evt).toBeTruthy();
    expect(evt!.city).toBe("Curitiba");
    expect(evt!.surface).toBe("home_city_chips");
  });

  it("expõe âncoras #cidades e #bairros para deep links", () => {
    const { container } = render(<CityQuickChips />);
    expect(container.querySelector("#cidades")).toBeTruthy();
    expect(container.querySelector("#bairros")).toBeTruthy();
    expect(container.querySelector("#cidade-curitiba")).toBeTruthy();
    expect(container.querySelector("#cidade-sao-jose-dos-pinhais")).toBeTruthy();
    expect(container.querySelector("#cidade-pinhais")).toBeTruthy();
    expect(container.querySelector("#cidade-piraquara")).toBeTruthy();
  });
});
