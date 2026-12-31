import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { HelmetProvider } from "@/lib/helmet-compat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { startingCopyFor, whatsappPriceLine } from "@/config/serviceStartingCopy";

const CASES: Array<[string, RegExp]> = [
  ["Pintura", /19,99\/m²/],
  ["Elétrica", /R\$ 149,99 por ponto/],
  ["Hidráulica", /2h/],
  ["Montagem de móveis", /24h/],
  ["Ar-condicionado", /179,99/],
  ["Interfone e CFTV", /149,99/],
  ["Redes e Wi-Fi", /129,99/],
  ["Informática", /99,99/],
];

const renderCta = (service: string, neighborhood?: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <WhatsAppCTAButton defaultService={service} defaultNeighborhood={neighborhood} />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("CTA de WhatsApp — valor inicial e janela por serviço", () => {
  it.each(CASES)("%s exibe o microcopy correto", (service, expected) => {
    const { unmount } = renderCta(service);
    const hint = screen.getByTestId("cta-price-hint");
    expect(hint.textContent).toMatch(expected);
    expect(hint.textContent).toMatch(/Valor inicial/);
    expect(hint.textContent).toMatch(/complexidade, deslocamento e materiais/);
    unmount();
  });

  it("mensagem pré-preenchida inclui valor inicial, janela e bairro", () => {
    const line = whatsappPriceLine("Hidráulica", "Batel");
    expect(line).toContain("R$ 99,99");
    expect(line).toContain("bairro Batel");
    expect(line).toContain("20 min");
    expect(line).toContain("valor final varia");
  });

  it("serviço sem catálogo não gera microcopy nem linha de preço", () => {
    expect(startingCopyFor("Serviço inexistente xyz")).toBeNull();
    expect(whatsappPriceLine("Serviço inexistente xyz")).toBeNull();
    renderCta("Serviço inexistente xyz");
    expect(screen.queryByTestId("cta-price-hint")).toBeNull();
  });
});
