import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchSeoOverrides, SeoOverridesArraySchema } from "./seoOverrides";

const silentLogger = { warn: vi.fn(), error: vi.fn(), info: vi.fn() };

function mockFetch(impl: () => Promise<Response> | Response) {
  // @ts-expect-error override global
  globalThis.fetch = vi.fn(impl);
}

beforeEach(() => {
  silentLogger.warn.mockReset();
  silentLogger.error.mockReset();
  silentLogger.info.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("SeoOverridesArraySchema", () => {
  it("aceita array vazio", () => {
    expect(SeoOverridesArraySchema.safeParse([]).success).toBe(true);
  });

  it("aceita registros com campos opcionais", () => {
    const r = SeoOverridesArraySchema.safeParse([
      { path: "/curitiba", title: "X", description: null },
    ]);
    expect(r.success).toBe(true);
  });

  it("rejeita objetos sem path", () => {
    const r = SeoOverridesArraySchema.safeParse([{ title: "x" }]);
    expect(r.success).toBe(false);
  });

  it("rejeita resposta que não é array", () => {
    const r = SeoOverridesArraySchema.safeParse({ foo: "bar" });
    expect(r.success).toBe(false);
  });
});

describe("fetchSeoOverrides — modo strict", () => {
  it("retorna overrides validados quando a API responde corretamente", async () => {
    mockFetch(
      () =>
        new Response(JSON.stringify([{ path: "/", title: "Home" }]), {
          status: 200,
        }),
    );
    const result = await fetchSeoOverrides({ strict: true, logger: silentLogger });
    expect(result.source).toBe("api");
    expect(result.overrides).toHaveLength(1);
    expect(result.overrides[0].path).toBe("/");
  });

  it("lança erro quando a API retorna formato inválido", async () => {
    mockFetch(
      () =>
        new Response(JSON.stringify([{ no_path: true }]), { status: 200 }),
    );
    await expect(
      fetchSeoOverrides({ strict: true, logger: silentLogger }),
    ).rejects.toThrow(/schema SeoOverride/);
  });

  it("lança erro quando a API retorna status não-OK", async () => {
    mockFetch(() => new Response("oops", { status: 500, statusText: "Server Error" }));
    await expect(
      fetchSeoOverrides({ strict: true, logger: silentLogger }),
    ).rejects.toThrow(/500/);
  });

  it("lança erro em falha de rede", async () => {
    mockFetch(() => Promise.reject(new Error("ECONNREFUSED")));
    await expect(
      fetchSeoOverrides({ strict: true, logger: silentLogger }),
    ).rejects.toThrow(/ECONNREFUSED/);
  });
});

describe("fetchSeoOverrides — modo offline (strict=false)", () => {
  it("retorna lista vazia + warning em falha de rede", async () => {
    mockFetch(() => Promise.reject(new Error("offline")));
    const result = await fetchSeoOverrides({ strict: false, logger: silentLogger });
    expect(result.source).toBe("offline");
    expect(result.overrides).toEqual([]);
    expect(silentLogger.warn).toHaveBeenCalled();
  });

  it("retorna lista vazia em status não-OK sem lançar", async () => {
    mockFetch(() => new Response("nope", { status: 503, statusText: "Unavailable" }));
    const result = await fetchSeoOverrides({ strict: false, logger: silentLogger });
    expect(result.source).toBe("empty");
    expect(result.overrides).toEqual([]);
  });

  it("usa cache quando disponível e API falhou", async () => {
    mockFetch(() => Promise.reject(new Error("down")));
    const fakeFs = {
      readFile: vi
        .fn()
        .mockResolvedValue(JSON.stringify([{ path: "/cached", title: "C" }])),
      writeFile: vi.fn().mockResolvedValue(undefined),
    };
    const result = await fetchSeoOverrides({
      strict: false,
      logger: silentLogger,
      cachePath: "/tmp/cache.json",
      fs: fakeFs,
    });
    expect(result.source).toBe("cache");
    expect(result.overrides[0].path).toBe("/cached");
    expect(fakeFs.readFile).toHaveBeenCalledWith("/tmp/cache.json", "utf8");
  });

  it("grava no cache após sucesso da API", async () => {
    mockFetch(
      () => new Response(JSON.stringify([{ path: "/" }]), { status: 200 }),
    );
    const fakeFs = {
      readFile: vi.fn(),
      writeFile: vi.fn().mockResolvedValue(undefined),
    };
    await fetchSeoOverrides({
      strict: false,
      logger: silentLogger,
      cachePath: "/tmp/cache.json",
      fs: fakeFs,
    });
    expect(fakeFs.writeFile).toHaveBeenCalledWith(
      "/tmp/cache.json",
      expect.stringContaining('"path": "/"'),
      "utf8",
    );
  });
});