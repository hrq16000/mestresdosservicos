import { describe, expect, it, vi } from "vitest";
import { queueIdleRouteWarmers } from "@/lib/warmRoute";

const flush = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("background route warming", () => {
  it("starts one import per idle callback and waits for completion", async () => {
    const idle: Array<() => void> = [];
    let complete!: () => void;
    const first = new Promise<void>((resolve) => { complete = resolve; });
    const warm = vi.fn((path: string) => path === "/a" ? first : Promise.resolve());
    queueIdleRouteWarmers(["/a", "/b"], (callback) => idle.push(callback), warm);
    expect(idle).toHaveLength(1);
    expect(warm).not.toHaveBeenCalled();

    idle.shift()!();
    await flush();
    expect(warm.mock.calls).toEqual([["/a"]]);
    expect(idle).toHaveLength(0);

    complete();
    await flush();
    expect(idle).toHaveLength(1);
    idle.shift()!();
    await flush();
    expect(warm.mock.calls).toEqual([["/a"], ["/b"]]);
    expect(idle).toHaveLength(0);
  });

  it("continues after a rejected background import", async () => {
    const idle: Array<() => void> = [];
    const warm = vi.fn((path: string) => path === "/a" ? Promise.reject(new Error("chunk")) : Promise.resolve());
    queueIdleRouteWarmers(["/a", "/b"], (callback) => idle.push(callback), warm);
    idle.shift()!();
    await flush();
    expect(idle).toHaveLength(1);
    idle.shift()!();
    await flush();
    expect(warm.mock.calls).toEqual([["/a"], ["/b"]]);
    expect(idle).toHaveLength(0);
  });

  it("does not schedule work for an empty queue", () => {
    const schedule = vi.fn();
    const warm = vi.fn();
    queueIdleRouteWarmers([], schedule, warm);
    expect(schedule).not.toHaveBeenCalled();
    expect(warm).not.toHaveBeenCalled();
  });
});
