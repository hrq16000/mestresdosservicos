import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";

const renderCta = (props: Record<string, unknown> = {}) =>
  render(
    <MemoryRouter>
      <WhatsAppCTAButton defaultService="eletricista" {...props} />
    </MemoryRouter>,
  );

describe("WhatsAppCTAButton — price hint", () => {
  it("usa cor explícita por padrão (não herda o foreground do ancestral)", () => {
    renderCta();
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.className).toContain("text-card-foreground");
    expect(hint.className).toContain("bg-card");
  });

  it("priceHintClassName sobrescreve a cor padrão (fundo escuro)", () => {
    renderCta({ priceHintClassName: "text-primary-foreground/90" });
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.className).toContain("text-primary-foreground/90");
    // tailwind-merge precisa remover o token padrão, senão a ordem no CSS decide
    // a cor e o texto volta a ficar ilegível sobre bg-hero.
    expect(hint.className).not.toContain("text-card-foreground");
  });

  it("priceHintClassName também sobrescreve a superfície (bg)", () => {
    renderCta({ priceHintClassName: "bg-background/95" });
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.className).toContain("bg-background/95");
    expect(hint.className).not.toMatch(/(^|\s)bg-card(\s|$)/);
  });

  it("mantém a superfície opaca em hover/focus (grupo do CTA)", () => {
    const { container } = renderCta();
    // o wrapper precisa ser um `group` para os estados hover/focus-within do CSS
    expect(container.querySelector(".group")).toBeTruthy();
    const hint = screen.getByTestId("cta-price-hint");
    // nenhuma classe de opacidade reduzida — hover/focus só reforçam o chip
    expect(hint.className).not.toMatch(/opacity-[0-7]/);
  });

  it("marca data-loading enquanto o quiz abre (estado de carregamento)", () => {
    renderCta();
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.getAttribute("data-loading")).toBe("false");
    fireEvent.click(screen.getByTestId("whatsapp-cta-button"));
    expect(screen.getByTestId("cta-price-hint").getAttribute("data-loading")).toBe("true");
  });
});
