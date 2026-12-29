import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: mocks.from },
}));
vi.mock("@/lib/utm", () => ({ getUtms: () => ({}) }));

import { persistFunnelEvent } from "@/lib/funnelEvents";

const BOT_UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const HUMAN_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";

beforeEach(() => {
  mocks.from.mockReset();
  mocks.insert.mockReset();
  mocks.insert.mockReturnValue({ then: vi.fn() });
  mocks.from.mockReturnValue({ insert: mocks.insert });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("telemetria do funil", () => {
  it("não grava evento de um crawler", () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(BOT_UA);

    persistFunnelEvent({ eventType: "wa_click", ctaLocation: "hero" });

    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("mantém o evento de um visitante comum", () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue(HUMAN_UA);

    persistFunnelEvent({ eventType: "wa_click", ctaLocation: "hero" });

    expect(mocks.from).toHaveBeenCalledWith("click_events");
    expect(mocks.insert).toHaveBeenCalledOnce();
  });
});
