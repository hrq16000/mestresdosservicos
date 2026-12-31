import { useState } from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import InstallationQuoteFields, { InstallationQuoteReview } from "@/components/InstallationQuoteFields";
import { newInstallationDraft } from "@/lib/installationQuoteDraft";
function Harness() {
  const [draft, setDraft] = useState(newInstallationDraft);
  return <><InstallationQuoteFields value={draft} onChange={setDraft} /><InstallationQuoteReview value={draft} /></>;
}
describe("calculadora de fixações no funil", () => {
  it("apresenta o mínimo inicial sem inventar uma estimativa quando faltam dados", () => {
    render(<Harness />);
    expect(screen.getByRole("group").textContent).toContain("99,99");
    expect(screen.queryByLabelText("Revisão da estimativa")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("calcula 24 furos, permite editar, encaminha parede não tabelada e muda modalidade sem somar", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Por furo" }));
    for (const [label, quantity] of [["Varões de cortina",3],["Quadros pequenos",10],["Quadros grandes",1]]) {
      fireEvent.change(screen.getByRole("spinbutton", { name: label + " — quantidade" }), { target: { value: quantity } });
    }
    expect(screen.getByRole("status").textContent).toContain("Valor sob avaliação");
    fireEvent.change(screen.getByLabelText("Tipo de parede"), { target: { value: "masonry" } });
    expect(screen.getByRole("status").textContent).toContain("480,00");
    expect(screen.getByLabelText("Revisão da estimativa").textContent).toContain("24 furos");
    fireEvent.change(screen.getByRole("spinbutton", { name: "Varões de cortina — furos por item" }), { target: { value: 6 } });
    expect(screen.getByRole("status").textContent).toContain("600,00");
    fireEvent.change(screen.getByLabelText("Tipo de parede"), { target: { value: "concrete" } });
    expect(screen.getByRole("status").textContent).not.toContain("600,00");
    fireEvent.click(screen.getByRole("button", { name: "Por tempo" }));
    fireEvent.change(screen.getByRole("spinbutton", { name: "Tempo estimado em minutos" }), { target: { value: 21 } });
    expect(screen.getByRole("status").textContent).toContain("149,99");
    fireEvent.click(screen.getByRole("button", { name: "Avaliação técnica" }));
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByLabelText("Revisão da estimativa")).toBeNull();
  });
});
