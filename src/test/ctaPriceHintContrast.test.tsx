import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
    expect(hint.className).toContain("text-muted-foreground");
  });

  it("priceHintClassName sobrescreve a cor padrão (fundo escuro)", () => {
    renderCta({ priceHintClassName: "text-primary-foreground/90" });
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.className).toContain("text-primary-foreground/90");
    // tailwind-merge precisa remover o token padrão, senão a ordem no CSS decide
    // a cor e o texto volta a ficar ilegível sobre bg-hero.
    expect(hint.className).not.toContain("text-muted-foreground");
  });
});
