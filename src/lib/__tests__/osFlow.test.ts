import { describe, expect, it } from "vitest";
import {
  LAB_MIN_VALUE,
  OS_CATEGORIES,
  VISIT_FEE,
  buildOsWhatsAppMessage,
  resolveModality,
} from "@/lib/osFlow";

describe("osFlow", () => {
  it("força coleta/laboratório para itens de bancada mesmo em categorias de visita", () => {
    expect(resolveModality("outro", "TV")).toBe("coleta");
    expect(resolveModality("informatica", "Notebook")).toBe("coleta");
    expect(resolveModality("eletrica", "Tomada / Interruptor")).toBe("visita");
    expect(resolveModality("civil", "Pintura")).toBe("obra");
  });

  it("todas as categorias têm itens e rótulo", () => {
    for (const c of OS_CATEGORIES) {
      expect(c.items.length).toBeGreaterThan(0);
      expect(c.label.length).toBeGreaterThan(2);
    }
  });

  it("mensagem de visita traz a taxa e as regras aceitas", () => {
    const msg = buildOsWhatsAppMessage({
      protocol: "OS-20260101-ABCDE",
      name: "Maria",
      categoryId: "montagem",
      item: "Montagem de móveis",
      modality: "visita",
      description: "Montar guarda-roupa 3 portas",
      city: "Curitiba",
    });
    expect(msg).toContain("OS-20260101-ABCDE");
    expect(msg).toContain(VISIT_FEE);
    expect(msg).toContain("Proibido fumar");
    expect(msg).not.toContain(LAB_MIN_VALUE);
  });

  it("mensagem de coleta anexa os termos de laboratório", () => {
    const msg = buildOsWhatsAppMessage({
      protocol: "OS-20260101-ZZZZZ",
      name: "João",
      categoryId: "eletronicos",
      item: "TV",
      modality: "coleta",
      description: "TV liga mas sem imagem",
    });
    expect(msg).toContain(LAB_MIN_VALUE);
    expect(msg).toContain("Banho químico");
    expect(msg).toContain("15 a 45 dias");
    expect(msg).not.toMatch(/CNPJ/i);
  });

  it("não gera linhas em branco triplas", () => {
    const msg = buildOsWhatsAppMessage({
      protocol: "OS-1",
      name: "A",
      categoryId: "informatica",
      item: "Notebook",
      modality: "coleta",
      description: "teste",
    });
    expect(msg).not.toMatch(/\n{3,}/);
  });
});
