import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SERVICE_PRICE_CATALOG } from "@/config/servicePriceCatalog";

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const isTest = (p: string) => /[\\/](test|tests|__tests__)[\\/]|\.(test|spec)\./.test(p);
const sources = walk("src")
  .filter((p) => /\.(ts|tsx)$/.test(p) && !isTest(p) && !p.endsWith("routeTree.gen.ts"))
  .map((p) => ({ p, src: readFileSync(p, "utf8") }));

const offenders = (re: RegExp) => sources.filter(({ src }) => re.test(src)).map(({ p }) => p);

describe("pendências da Rodada 3", () => {
  it("nenhum template emite Review ou nota agregada no JSON-LD", () => {
    expect(offenders(/["']@type["']\s*:\s*["'](Review|AggregateRating)["']/)).toEqual([]);
    expect(offenders(/\b(aggregateRating|reviewRating|ratingValue|reviewCount|ratingCount)\b\s*:/)).toEqual([]);
  });

  it("links dos termos apontam para /termos-orcamento-pre-aprovado", () => {
    expect(offenders(/["'`]\/termos-orcamento["'`#?]/)).toEqual([]);
  });

  it("tabela do marido segue o cálculo: 1º bloco R$ 99,99 e 1h R$ 299,99", () => {
    const price = (key: string) => SERVICE_PRICE_CATALOG.find((i) => i.key === key)?.price;
    expect(price("marido-de-aluguel.servico-rapido")).toBe("R$ 99,99");
    expect(price("marido-de-aluguel.hora-tecnica")).toBe("R$ 299,99");
  });

  it('não usa "sob orçamento" nos textos do site', () => {
    expect(offenders(/sob or[cç]amento/i)).toEqual([]);
  });

  it("janela do serviço rápido de R$ 99,99 é de 20 min, não 30", () => {
    expect(offenders(/99,99[^.\n]{0,40}(até |por |\/)30 ?min/i)).toEqual([]);
    expect(offenders(/30 ?min(utos)? de bancada/i)).toEqual([]);
  });
});
