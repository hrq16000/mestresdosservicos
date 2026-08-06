import { describe, it, expect } from "vitest";
import { BAIRRO_SERVICOS } from "@/data/bairroServicos";
import { getBairrosVizinhos, getRegiao, BAIRRO_REGIAO } from "@/data/bairroVizinhos";

describe("vizinhança de bairros (SEO local)", () => {
  it("mapeia apenas slugs existentes no dataset", () => {
    const slugs = new Set(BAIRRO_SERVICOS.map((e) => e.bairroSlug));
    const orfaos = Object.keys(BAIRRO_REGIAO).filter((s) => !slugs.has(s));
    expect(orfaos).toEqual([]);
  });

  it("retorna vizinhos da mesma regional", () => {
    const vz = getBairrosVizinhos("eletricista", "batel", "curitiba", 8);
    expect(vz.length).toBeGreaterThan(0);
    expect(vz.every((b) => b.servicoKey === "eletricista")).toBe(true);
    expect(vz.every((b) => b.bairroSlug !== "batel")).toBe(true);
    expect(vz.every((b) => getRegiao(b.bairroSlug) === "curitiba-centro")).toBe(true);
  });

  it("nunca cruza cidades no fallback", () => {
    const vz = getBairrosVizinhos("cftv", "centro-sjp", "sao-jose-dos-pinhais", 8);
    expect(vz.every((b) => b.citySlug === "sao-jose-dos-pinhais")).toBe(true);
  });

  it("não quebra para bairro não mapeado", () => {
    const vz = getBairrosVizinhos("pintor", "slug-inexistente", "curitiba", 4);
    expect(vz.length).toBeLessThanOrEqual(4);
  });
});
