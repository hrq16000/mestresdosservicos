import { describe, it, expect, beforeEach, vi } from "vitest";

/**
 * Garante que os UTMs capturados na URL de entrada permanecem intactos
 * nos eventos GA4/dataLayer — inclusive em reenvios (retry) do mesmo evento.
 */
describe("integridade dos UTMs até o GA4", () => {
  beforeEach(async () => {
    vi.resetModules();
    localStorage.clear();
    window.dataLayer = [];
    localStorage.setItem("mds_consent", "granted");
    window.history.replaceState(
      {},
      "",
      "/?utm_source=google&utm_medium=cpc&utm_campaign=eletricista-ctba&gclid=ABC123",
    );
    const { captureUtms } = await import("@/lib/utm");
    captureUtms();
  });

  it("anexa os UTMs persistidos ao evento de WhatsApp", async () => {
    const { trackWhatsApp } = await import("@/lib/track");
    trackWhatsApp({ surface: "hero", service: "Eletricista", neighborhood: "Batel", city: "Curitiba" });
    const ev = (window.dataLayer as Record<string, unknown>[]).at(-1)!;
    expect(ev["utm_source"]).toBe("google");
    expect(ev["utm_medium"]).toBe("cpc");
    expect(ev["utm_campaign"]).toBe("eletricista-ctba");
    expect(ev["gclid"]).toBe("ABC123");
  });

  it("mantém os mesmos UTMs em cliques de ligação e em retries", async () => {
    const { trackPhone } = await import("@/lib/track");
    trackPhone({ surface: "sticky" });
    trackPhone({ surface: "sticky" });
    trackPhone({ surface: "sticky" });
    const evs = window.dataLayer as Record<string, unknown>[];
    const utms = evs.map((e) => `${e["utm_source"]}|${e["utm_medium"]}|${e["utm_campaign"]}|${e["gclid"]}`);
    expect(new Set(utms).size).toBe(1);
    expect(utms[0]).toBe("google|cpc|eletricista-ctba|ABC123");
  });
});
