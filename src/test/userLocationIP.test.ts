import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearUserLocation, detectByIP, getUserLocation, setUserLocation } from "@/lib/userLocation";

const success = () => new Response(JSON.stringify({ success: true, city: "Curitiba" }));
const deferred = () => {
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((done) => { resolve = done; });
  return { promise, resolve };
};

describe("IP location lookup", () => {
  beforeEach(() => clearUserLocation());
  afterEach(() => vi.unstubAllGlobals());

  it("shares one provider cascade and dispatches one storage change", async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(new Response("", { status: 429 })).mockResolvedValueOnce(success());
    vi.stubGlobal("fetch", fetcher);
    const changed = vi.fn();
    window.addEventListener("mds-location-change", changed);
    try {
      const first = detectByIP();
      const second = detectByIP({ reuseRecent: true });
      expect(first).toBe(second);
      const [a, b] = await Promise.all([first, second]);
      expect(a).toEqual(b);
      expect(a?.city).toBe("Curitiba");
      expect(a?.source).toBe("ip");
      expect(fetcher).toHaveBeenCalledTimes(2);
      expect(changed).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener("mds-location-change", changed);
    }
  });

  it("reuses fresh approximate data for automatic calls but permits explicit refresh", async () => {
    const fetcher = vi.fn().mockImplementation(async () => success());
    vi.stubGlobal("fetch", fetcher);
    const first = await detectByIP();
    const reused = await detectByIP({ reuseRecent: true });
    expect(reused).toEqual(JSON.parse(JSON.stringify(first)));
    expect(fetcher).toHaveBeenCalledTimes(1);
    await detectByIP();
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it("does not start an automatic lookup over confirmed manual/GPS location", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    for (const source of ["manual", "gps"] as const) {
      setUserLocation({ city: "Pinhais", source });
      expect(await detectByIP({ reuseRecent: true })).toBeNull();
      expect(getUserLocation()?.source).toBe(source);
    }
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("does not overwrite a manual choice made during the request", async () => {
    const pending = deferred();
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(pending.promise));
    const request = detectByIP();
    const manual = setUserLocation({ city: "Pinhais", source: "manual" });
    pending.resolve(success());
    expect(await request).toBeNull();
    expect(getUserLocation()).toEqual(manual);
  });

  it("does not restore a location cleared during the request", async () => {
    const pending = deferred();
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(pending.promise));
    const request = detectByIP();
    clearUserLocation();
    pending.resolve(success());
    expect(await request).toBeNull();
    expect(getUserLocation()).toBeNull();
  });

  it("protects a location changed in another tab during the request", async () => {
    const pending = deferred();
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(pending.promise));
    const request = detectByIP();
    const manual = { city: "Colombo", source: "manual", updatedAt: Date.now() };
    localStorage.setItem("mds_user_location_v1", JSON.stringify(manual));
    pending.resolve(success());
    expect(await request).toBeNull();
    expect(getUserLocation()).toEqual(manual);
  });

  it("refreshes stale approximate data", async () => {
    localStorage.setItem("mds_user_location_v1", JSON.stringify({
      city: "Colombo", source: "ip", updatedAt: Date.now() - 31_000,
    }));
    const fetcher = vi.fn().mockImplementation(async () => success());
    vi.stubGlobal("fetch", fetcher);
    expect((await detectByIP({ reuseRecent: true }))?.city).toBe("Curitiba");
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("releases the shared promise after all providers fail", async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error("offline"));
    vi.stubGlobal("fetch", fetcher);
    expect(await detectByIP()).toBeNull();
    expect(fetcher).toHaveBeenCalledTimes(3);
    fetcher.mockResolvedValue(success());
    expect((await detectByIP())?.city).toBe("Curitiba");
    expect(fetcher).toHaveBeenCalledTimes(4);
  });
});
