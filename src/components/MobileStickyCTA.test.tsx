import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import MobileStickyCTA from "./MobileStickyCTA";

const fireScroll = (y: number) => {
  Object.defineProperty(window, "scrollY", { value: y, writable: true, configurable: true });
  window.dispatchEvent(new Event("scroll"));
};

describe("MobileStickyCTA", () => {
  beforeEach(() => {
    document.body.classList.remove("has-mobile-cta");
  });

  afterEach(() => {
    document.body.classList.remove("has-mobile-cta");
  });

  it("aparece após 200px de scroll e adiciona has-mobile-cta no body", async () => {
    render(
      <MemoryRouter>
        <MobileStickyCTA />
      </MemoryRouter>
    );
    expect(document.body.classList.contains("has-mobile-cta")).toBe(false);
    await act(async () => {
      fireScroll(250);
    });
    expect(document.body.classList.contains("has-mobile-cta")).toBe(true);
  });

  it("usa env(safe-area-inset-bottom) para iOS/Android", () => {
    const { container } = render(
      <MemoryRouter>
        <MobileStickyCTA />
      </MemoryRouter>
    );
    const inner = container.querySelector(".bg-background\\/95");
    expect(inner).toBeTruthy();
    // Tailwind class precisa conter env(safe-area-inset-bottom)
    expect(inner!.className).toContain("safe-area-inset-bottom");
  });

  it("é oculto em telas md+ via classe md:hidden", () => {
    const { container } = render(
      <MemoryRouter>
        <MobileStickyCTA />
      </MemoryRouter>
    );
    const root = container.querySelector(".md\\:hidden");
    expect(root).toBeTruthy();
  });
});
