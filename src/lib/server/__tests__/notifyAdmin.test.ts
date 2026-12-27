import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

/**
 * Testes locais do notify-admin + cliente CallMeBot.
 * Nada sai da máquina: o `externalFetch` e o cliente Supabase admin são mockados.
 */

const fetchMock = vi.fn();
const inserted: Record<string, unknown>[] = [];

vi.mock("@/lib/server/externalFetch.server", () => ({
  externalFetch: (_label: string, input: string | URL, init?: RequestInit) => fetchMock(input, init),
  isOfflineMode: () => false,
  mockedResponse: () => new Response("{}", { status: 200 }),
}));

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: () => ({
      // isDuplicate(): nunca duplicado nestes testes
      select: () => ({
        eq: () => ({
          eq: () => ({
            eq: () => ({ gte: () => ({ limit: async () => ({ data: [] }) }) }),
          }),
        }),
      }),
      insert: (row: Record<string, unknown>) => {
        inserted.push(row);
        return { select: () => ({ single: async () => ({ data: { id: "alert-1" }, error: null }) }) };
      },
    }),
  },
}));

const payload = {
  type: "quiz",
  data: { nome: "X", telefone: "0", servico: "Conserto de TV", cidade: "Curitiba", descricao: "não liga" },
};

const call = async () => {
  const { default: handler } = await import("@/lib/server/fns/notify-admin.server");
  const res = await handler(
    new Request("http://local/api/fn/notify-admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
  return (await res.json()) as { whatsapp: { ok: boolean; attempts: number; reason?: string } };
};

beforeEach(() => {
  vi.resetModules();
  inserted.length = 0;
  fetchMock.mockReset();
  process.env["CALLMEBOT_ENABLED"] = "true";
  process.env["CALLMEBOT_PHONE"] = "5541999999999";
  process.env["CALLMEBOT_API_KEY"] = "123456";
  process.env["CALLMEBOT_BACKOFF_BASE_MS"] = "5";
  process.env["CALLMEBOT_TIMEOUT_MS"] = "40";
  process.env["LOCAL_OFFLINE"] = "false";
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("diagnoseApiKey", () => {
  it("aceita chave numérica e rejeita formatos inválidos com motivo claro", async () => {
    const { diagnoseApiKey } = await import("@/lib/server/callmebot.server");
    expect(diagnoseApiKey("123456").valid).toBe(true);
    expect(diagnoseApiKey("").problem).toBe("empty");
    expect(diagnoseApiKey("apikey=123456").problem).toBe("looks_like_placeholder");
    expect(diagnoseApiKey('"123456"').problem).toBe("invalid_chars");
    expect(diagnoseApiKey("12").problem).toBe("too_short");
    expect(diagnoseApiKey("1234567890123").problem).toBe("too_long");
    // nunca expõe a chave inteira
    expect(diagnoseApiKey("987654").masked).toBe("98***54");
  });
});

describe("interruptor do CallMeBot", () => {
  it("sendCallMeBot devolve disabled sem tocar na rede", async () => {
    process.env["CALLMEBOT_ENABLED"] = "false";
    const { sendCallMeBot } = await import("@/lib/server/callmebot.server");
    const r = await sendCallMeBot("oi", "test");
    expect(r.ok).toBe(false);
    expect(r.reason).toBe("disabled");
    expect(r.attempts).toBe(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("notify-admin não envia nem registra alerta com o canal desligado", async () => {
    process.env["CALLMEBOT_ENABLED"] = "false";
    const out = await call();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(inserted.length).toBe(0);
    expect(out.whatsapp.ok).toBe(true);
  });
});

describe("notify-admin + CallMeBot", () => {
  it("falha do gateway: 3 tentativas com backoff exponencial crescente", async () => {
    const times: number[] = [];
    fetchMock.mockImplementation(async () => {
      times.push(Date.now());
      return new Response("ERROR", { status: 500 });
    });

    const out = await call();

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(out.whatsapp.ok).toBe(false);
    expect(out.whatsapp.attempts).toBe(3);
    // backoff cresce: 2º intervalo maior que o 1º (base 5ms → 5ms e 10ms + jitter)
    const gap1 = times[1]! - times[0]!;
    const gap2 = times[2]! - times[1]!;
    expect(gap1).toBeGreaterThanOrEqual(4);
    expect(gap2).toBeGreaterThanOrEqual(gap1 - 200);

    const row = inserted[0]!;
    expect(row["status"]).toBe("error");
    expect(row["attempts"]).toBe(3);
    expect(String(row["error_reason"])).toContain("gateway_error");
    // falha transitória agenda novo processamento (~10 min à frente)
    const retry = new Date(String(row["retry_after"])).getTime();
    expect(retry).toBeGreaterThan(Date.now() + 8 * 60_000);
  });

  it("timeout do gateway: aborta, repete e persiste motivo timeout com retry_after", async () => {
    fetchMock.mockImplementation(
      (_input: string, init?: RequestInit) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
        }),
    );

    const out = await call();

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(out.whatsapp.reason).toBe("timeout");
    const row = inserted[0]!;
    expect(row["status"]).toBe("error");
    expect(String(row["error_reason"])).toContain("timeout");
    expect(row["retry_after"]).toBeTruthy();
  });

  it("chave inválida: não faz chamadas de rede e não agenda retry automático", async () => {
    process.env["CALLMEBOT_API_KEY"] = "chave-errada";
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const out = await call();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(out.whatsapp.reason).toBe("invalid_apikey_format");
    expect(errSpy.mock.calls.flat().join(" ")).toContain("CALLMEBOT_API_KEY");
    const row = inserted[0]!;
    expect(row["status"]).toBe("error");
    expect(row["retry_after"]).toBeNull();
  });

  it("sucesso: registra envio sem retry_after", async () => {
    fetchMock.mockResolvedValue(new Response("Message queued", { status: 200 }));

    const out = await call();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(out.whatsapp.ok).toBe(true);
    const row = inserted[0]!;
    expect(row["status"]).toBe("sent");
    expect(row["retry_after"]).toBeNull();
  });
});
