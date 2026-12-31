import { describe, expect, it } from "vitest";
import { render, fireEvent, screen, cleanup } from "@testing-library/react";
import { useState } from "react";
import RequestIntentFields from "@/components/RequestIntentFields";
import { normalizeDeadline, normalizeIntent, requestIntentLine, RESOLUTION_DEADLINES } from "@/lib/requestTiming";
import { cityHasNoEmergency } from "@/config/cityMinimums";
import { buildOsWhatsAppMessage } from "@/lib/osFlow";

describe("intenção e prazo explícitos", () => {
  it.each(["O mais rápido possível", "Nas próximas 72 horas", "Nas próximas semanas", "Nos próximos meses"])("aceita o prazo %s", value => expect(normalizeDeadline(value)).toBe(value));
  it("não converte rascunho antigo em escolha do visitante", () => {
    expect(normalizeDeadline("Hoje (emergência)")).toBe("");
    expect(normalizeDeadline("Sem pressa, só orçamento")).toBe("");
    expect(normalizeIntent(undefined)).toBe("");
    expect(RESOLUTION_DEADLINES).toHaveLength(4);
  });
  it("permite pesquisar valores sem assumir contratação", () => {
    function Form() { const [value, setValue] = useState(""); return <RequestIntentFields id="test-intent" value={value} onChange={setValue} />; }
    render(<Form />);
    expect(screen.getByRole("radio", { name: "Quero resolver" })).not.toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Estou pesquisando valores" }));
    expect(screen.getByRole("radio", { name: "Estou pesquisando valores" })).toBeChecked();
    expect(requestIntentLine("Estou pesquisando valores")).toBe("Objetivo: Estou pesquisando valores");
    cleanup();
  });
  it.each(["Colombo", "Piraquara"])("não atende emergência em %s", city => expect(cityHasNoEmergency(city)).toBe(true));
  it("leva intenção e bairro na síntese da OS sem coluna nova", () => {
    const message = buildOsWhatsAppMessage({ protocol: "TESTE", name: "Cliente", categoryId: "informatica", item: "Notebook", modality: "coleta", description: `${requestIntentLine("Quero resolver")}\nTela sem imagem`, city: "Centro, São José dos Pinhais", urgency: "Nas próximas 72 horas" });
    expect(message).toContain("Objetivo: Quero resolver");
    expect(message).toContain("Centro, São José dos Pinhais");
    expect(message).toContain("Nas próximas 72 horas");
  });
});
