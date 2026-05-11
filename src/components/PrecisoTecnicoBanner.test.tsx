import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PrecisoTecnicoBanner from "./PrecisoTecnicoBanner";

vi.mock("@/lib/track", () => ({ trackClick: vi.fn() }));

const widths = [320, 375, 414];

function setWidth(w: number) {
  Object.defineProperty(window, "innerWidth", { writable: true, value: w });
  Object.defineProperty(document.documentElement, "clientWidth", {
    configurable: true,
    value: w,
  });
  window.dispatchEvent(new Event("resize"));
}

describe("PrecisoTecnicoBanner — overflow & layout", () => {
  for (const w of widths) {
    it(`renders without horizontal overflow at ${w}px (snug preset)`, () => {
      setWidth(w);
      const { container } = render(<PrecisoTecnicoBanner variant="default" />);
      const wrapper = container.firstElementChild as HTMLElement;
      expect(wrapper.className).toMatch(/max-w-full/);
      expect(wrapper.className).toMatch(/overflow-hidden/);
      const link = container.querySelector("a[data-track='banner-preciso-tecnico']") as HTMLElement;
      expect(link).toBeTruthy();
      expect(link.getAttribute("href")).toBe("https://precisodeumtecnico.com");
      expect(link.className).toMatch(/max-w-full/);
      const img = container.querySelector("img") as HTMLImageElement;
      expect(img).toBeTruthy();
      expect(img.className).toMatch(/max-w-full/);
      // snug preset adds object-contain to avoid cropping
      expect(img.className).toMatch(/object-contain/);
    });
  }

  it("shows fallback (role=img) when the image errors out", () => {
    setWidth(360);
    const { container } = render(<PrecisoTecnicoBanner variant="cftv" />);
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img).toBeTruthy();
    fireEvent.error(img);
    const fallback = screen.getByRole("img", { name: /Banner Preciso de um Técnico/i });
    expect(fallback).toBeTruthy();
    expect(fallback.className).toMatch(/max-w-full/);
    // No real <img> remains in fallback state
    expect(container.querySelector("img")).toBeNull();
  });

  it("uses the configured external URL on overlay CTA", () => {
    const { container } = render(<PrecisoTecnicoBanner variant="informatica" />);
    const link = container.querySelector("a[data-track='banner-preciso-tecnico']") as HTMLAnchorElement;
    expect(link.href).toContain("precisodeumtecnico.com");
    expect(link.target).toBe("_blank");
    expect(link.rel).toContain("sponsored");
  });
});