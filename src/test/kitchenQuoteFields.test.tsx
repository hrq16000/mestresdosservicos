import { useState } from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import KitchenQuoteFields from "@/components/KitchenQuoteFields";
import { newKitchenDraft } from "@/lib/kitchenQuote";
function Harness() {
  const [value, setValue] = useState(newKitchenDraft);
  return <KitchenQuoteFields value={value} onChange={setValue} />;
}
describe("calculadora de cozinha no funil", () => {
  it("calcula três módulos, um aéreo com vão e uma gaveta de cada tipo sem perder valores ao voltar", () => {
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Quantos módulos térreos?"), { target: { value: "3" } });
    expect(screen.getByRole("status").textContent).toContain("700,00");
    fireEvent.click(screen.getByRole("button", { name: "Próximos itens da cozinha" }));
    fireEvent.change(screen.getByLabelText("Total de portas dos módulos aéreos"), { target: { value: "2" } });
    fireEvent.change(screen.getByLabelText("Quantos vãos de gaveta ou nicho?"), { target: { value: "1" } });
    expect(screen.getByRole("status").textContent).toContain("1.050,00");
    fireEvent.click(screen.getByRole("button", { name: "Próximos itens da cozinha" }));
    fireEvent.change(screen.getByLabelText("Gavetas com corrediça telescópica"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Gavetas com corrediça de trilho"), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: "Próximos itens da cozinha" }));
    fireEvent.change(screen.getByLabelText("Gavetas sem corrediça telescópica"), { target: { value: "1" } });
    expect(screen.getByRole("status").textContent).toContain("1.250,00");
    fireEvent.click(screen.getByRole("button", { name: "Anterior na cozinha" }));
    expect((screen.getByLabelText("Gavetas com corrediça telescópica") as HTMLInputElement).value).toBe("1");
  });
});