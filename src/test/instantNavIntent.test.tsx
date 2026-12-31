import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import InstantNavBridge from "@/components/InstantNavBridge";

const { navigate, warmRoute, prewarmTopRoutes } = vi.hoisted(() => ({
  navigate: vi.fn(),
  warmRoute: vi.fn(() => Promise.resolve()),
  prewarmTopRoutes: vi.fn(),
}));
vi.mock("@/lib/router-compat", () => ({ useNavigate: () => navigate }));
vi.mock("@/lib/warmRoute", () => ({
  warmRoute,
  prewarmTopRoutes,
  hasWarmer: () => true,
  isWarmed: () => false,
}));

describe("prefetch por intenção", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("não aquece outras rotas na hidratação; mantém pointer/focus e navegação disponíveis", () => {
    vi.useFakeTimers();
    const view = render(<><InstantNavBridge /><a href="/eletrica">Elétrica</a></>);
    act(() => vi.advanceTimersByTime(1_000));
    expect(prewarmTopRoutes).not.toHaveBeenCalled();
    expect(warmRoute).not.toHaveBeenCalled();
    expect(window.__instantNavigate).toBeTypeOf("function");

    const link = view.getByRole("link", { name: "Elétrica" });
    fireEvent.pointerOver(link);
    expect(warmRoute).toHaveBeenCalledWith("/eletrica");
    fireEvent.focusIn(link);
    expect(warmRoute).toHaveBeenCalledTimes(2);

    window.__instantNavigate?.("/eletrica");
    expect(navigate).toHaveBeenCalledWith("/eletrica");
    view.unmount();
    expect(window.__instantNavigate).toBeUndefined();
  });
});
