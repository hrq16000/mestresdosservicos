import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "@/lib/router-compat";
import { HelmetProvider } from "@/lib/helmet-compat";
import WhatsAppCTAButton from "@/components/WhatsAppCTAButton";
import { startingCopyFor, whatsappPriceLine } from "@/config/serviceStartingCopy";

const CASES: Array<[string, RegExp]> = [
  ["Pintura", /19,99\/m²/],
  ["Elétrica", /R\$ 99,99/],
  ["Hidráulica", /2h/],
  ["Montagem de móveis", /24h/],
  ["Ar-condicionado", /R\\$ 600,00.*R\\$ 350,00/],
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
    const line = whatsappPriceLine("Elétrica", "Batel");
    expect(line).toContain("R$ 99,99");
    expect(line).toContain("bairro Batel");
    expect(line).toContain("30 min");
    expect(line).toContain("valor final varia");
  });

  it("mensagem de ar-condicionado explica BTUs, acesso e política de menor preço", () => {
    const line = whatsappPriceLine("Ar-condicionado");
    expect(line).toContain("R$ 600,00");
    expect(line).toContain("R$ 350,00");
    expect(line).toContain("BTUs");
    expect(line).toContain("escada ou andaime");
    expect(line).toContain("valor inicial do serviço dobra");
    expect(line).toContain("Não buscamos cobrir o menor orçamento");
  });

  it("serviço sem catálogo não gera microcopy nem linha de preço", () => {
    expect(startingCopyFor("Serviço inexistente xyz")).toBeNull();
    expect(whatsappPriceLine("Serviço inexistente xyz")).toBeNull();
    renderCta("Serviço inexistente xyz");
    expect(screen.queryByTestId("cta-price-hint")).toBeNull();
  });
});
