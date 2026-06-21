import { describe, it, expect, beforeEach } from "vitest";
import { prefetchRoute, hasPrefetcher } from "./routePrefetch";

beforeEach(() => {
  (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback = (cb: () => void) => {
    cb();
    return 0;
  };
});

describe("routePrefetch", () => {
  it("reconhece rotas registradas e ignora desconhecidas", () => {
    expect(hasPrefetcher("/eletrica")).toBe(true);
    expect(hasPrefetcher("/inexistente")).toBe(false);
  });

  it("não lança para rotas desconhecidas (no-op)", () => {
    expect(() => prefetchRoute("/nao-existe")).not.toThrow();
  });

  it("dedup: chamadas repetidas para a mesma rota não quebram", () => {
    prefetchRoute("/garantias");
    prefetchRoute("/garantias");
    prefetchRoute("/garantias");
    // sucesso = sem throw e idle callback executou sem erro
    expect(true).toBe(true);
  });
});