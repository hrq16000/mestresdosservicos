import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { externalFetch, isOfflineMode, mockedResponse } from "@/lib/server/externalFetch.server";

/**
 * Garante que, no modo local/offline, nenhuma chamada real a serviços de
 * terceiros (CallMeBot, Resend, IndexNow, PageSpeed, Slack) é disparada:
 * o helper apenas registra um console.log e devolve sucesso simulado.
 */
const ENV_KEYS = ["LOCAL_OFFLINE", "OFFLINE_MODE", "SUPABASE_URL"] as const;
const original: Record<string, string | undefined> = {};

beforeEach(() => {
  ENV_KEYS.forEach((k) => (original[k] = process.env[k]));
});

afterEach(() => {
  ENV_KEYS.forEach((k) => {
    if (original[k] === undefined) delete process.env[k];
    else process.env[k] = original[k] as string;
  });
  vi.restoreAllMocks();
});

const SERVICOS: [string, string][] = [
  ["callmebot", "https://api.callmebot.com/whatsapp.php?phone=1&text=oi&apikey=x"],
  ["resend", "https://api.resend.com/emails"],
  ["indexnow", "https://api.indexnow.org/indexnow"],
  ["pagespeed", "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"],
  ["slack", "https://hooks.slack.com/services/T000/B000/xxx"],
];

describe("modo offline", () => {
  it("detecta offline por flag e por Supabase local", () => {
    process.env["LOCAL_OFFLINE"] = "true";
    expect(isOfflineMode()).toBe(true);

    process.env["LOCAL_OFFLINE"] = "false";
    process.env["SUPABASE_URL"] = "https://prod.supabase.co";
    expect(isOfflineMode()).toBe(false);

    delete process.env["LOCAL_OFFLINE"];
    process.env["SUPABASE_URL"] = "http://127.0.0.1:54321";
    expect(isOfflineMode()).toBe(true);
  });

  it("não dispara fetch real e apenas loga em cada integração", async () => {
    process.env["LOCAL_OFFLINE"] = "true";
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    for (const [label, url] of SERVICOS) {
      const res = await externalFetch(label, url, { method: "POST" });
      expect(res.status).toBe(200);
      const body = (await res.json()) as { ok: boolean; mocked: boolean; label: string };
      expect(body).toMatchObject({ ok: true, mocked: true, label });
    }

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(logSpy.mock.calls.every(([msg]) => String(msg).includes("[offline-mock]"))).toBe(true);
    expect(logSpy).toHaveBeenCalledTimes(SERVICOS.length);
  });

  it("usa fetch real quando o modo offline está desligado", async () => {
    process.env["LOCAL_OFFLINE"] = "false";
    process.env["SUPABASE_URL"] = "https://prod.supabase.co";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("ok", { status: 200 }));

    await externalFetch("resend", "https://api.resend.com/emails");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("mockedResponse carrega o rótulo e os extras", async () => {
    const res = mockedResponse("indexnow", { urls: 3 });
    expect(await res.json()).toMatchObject({ ok: true, mocked: true, label: "indexnow", urls: 3 });
  });
});
