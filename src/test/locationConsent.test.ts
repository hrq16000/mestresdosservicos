import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isBotUserAgent } from "@/lib/botDetection";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: mocks.from },
}));

import { logLocationConsent } from "@/lib/locationConsent";

const BOT_UA =
  "Mozilla/5.0 (compatible; meta-webindexer/1.1; +https://developers.facebook.com/docs/sharing/webmasters/crawler)";
const HUMAN_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36";

beforeEach(() => {
  mocks.from.mockReset();
  mocks.insert.mockReset();
  mocks.insert.mockResolvedValue({ data: null, error: null });
  mocks.from.mockReturnValue({ insert: mocks.insert });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("detecção de bots na telemetria de localização", () => {
  it("reconhece crawlers conhecidos, inclusive variações sem a palavra bot", () => {
    const bots = [
      "Googlebot/2.1",
      "Bytespider",
      "Mediapartners-Google",
      "GoogleOther",
      "meta-webindexer/1.1",
      "meta-externalagent/1.1",
      "HeadlessChrome/151.0.0.0",
    ];

    for (const ua of bots) expect(isBotUserAgent(ua), ua).toBe(true);
  });

  it("não classifica um navegador comum como bot", () => {
    expect(isBotUserAgent(HUMAN_UA)).toBe(false);
    expect(isBotUserAgent("")).toBe(false);
    expect(isBotUserAgent(null)).toBe(false);
  });

  it("não envia registro quando o navegador é um crawler", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(BOT_UA);

    await logLocationConsent({ source: "ip", city: "Curitiba" });

    expect(mocks.from).not.toHaveBeenCalled();
    expect(mocks.insert).not.toHaveBeenCalled();
  });

  it("mantém o registro de um visitante com navegador comum", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(HUMAN_UA);

    await logLocationConsent({ source: "ip", city: "Curitiba", consent: true });

    expect(mocks.from).toHaveBeenCalledWith("location_consent_log");
    expect(mocks.insert).toHaveBeenCalledWith(
      expect.objectContaining({ source: "ip", city: "Curitiba", user_agent: HUMAN_UA }),
    );
  });
});
