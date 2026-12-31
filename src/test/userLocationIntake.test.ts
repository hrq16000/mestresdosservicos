import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { detectByIP, getUserLocation, setUserLocation } from "@/lib/userLocation";
describe("cidade única no site e triagem", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());
  it.each(["manual", "gps", "ip"] as const)("reutiliza cidade e bairro de origem %s sem consulta", async source => {
    setUserLocation({ city: "São José dos Pinhais", neighborhood: "Centro", source });
    const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
    expect(await detectByIP()).toMatchObject({ city: "São José dos Pinhais", neighborhood: "Centro", source });
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("não substitui edição feita enquanto IP estava pendente", async () => {
    let finish!: (value: unknown) => void;
    vi.stubGlobal("fetch", vi.fn(() => new Promise(resolve => { finish = resolve; })));
    const pending = detectByIP();
    setUserLocation({ city: "São José dos Pinhais", neighborhood: "Centro", source: "manual" });
    finish({ ok: true, json: async () => ({ success: true, city: "Curitiba" }) });
    expect(await pending).toMatchObject({ city: "São José dos Pinhais", neighborhood: "Centro" });
    expect(getUserLocation()?.city).toBe("São José dos Pinhais");
  });
  it("consulta uma única vez quando cidade ainda é desconhecida", async () => {
    const fetcher = vi.fn(async () => ({ ok: true, json: async () => ({ success: true, city: "São José dos Pinhais" }) }));
    vi.stubGlobal("fetch", fetcher);
    const [home, quiz] = await Promise.all([detectByIP(), detectByIP()]);
    expect(home?.city).toBe("São José dos Pinhais"); expect(quiz?.city).toBe(home?.city);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
