import { renderToString } from "react-dom/server";
import { render, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CanonicalManager from "@/components/CanonicalManager";
import { canonicalHeadLinks, staticCanonicalPath, SSR_CANONICAL_ID, CANONICAL_ORIGIN } from "@/lib/ssr-canonical";
const state = vi.hoisted(() => ({ pathname: "/marido-de-aluguel", search: "" }));
vi.mock("@/lib/router-compat", () => ({ useLocation: () => state }));
afterEach(() => {
  cleanup();
  document.head.querySelectorAll('link[rel="canonical"]').forEach(link => link.remove());
  state.pathname = "/marido-de-aluguel";
});
describe("canonical SSR e hidratação", () => {
  it("o link real do shell aparece no head HTML antes do JS e não inclui UTM", () => {
    const canonical = canonicalHeadLinks(staticCanonicalPath(state.pathname, "?utm_source=teste"))[0];
    const html = renderToString(<html><head><title>Teste</title><link {...canonical} /></head><body><CanonicalManager /><main>Serviço</main></body></html>);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const links = doc.head.querySelectorAll('link[rel="canonical"]');
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute("href")).toBe(CANONICAL_ORIGIN + state.pathname);
    expect(links[0].id).toBe(SSR_CANONICAL_ID);
  });
  it("mantém o nó SSR e remove apenas o duplicado imperativo do Helmet", async () => {
    const native = document.createElement("link");
    native.rel = "canonical";
    native.href = CANONICAL_ORIGIN + state.pathname;
    native.id = SSR_CANONICAL_ID;
    document.head.append(native);
    render(<CanonicalManager />);
    const explicit = document.createElement("link");
    explicit.rel = "canonical";
    explicit.href = native.href;
    explicit.setAttribute("data-rh", "true");
    document.head.append(explicit);
    await waitFor(() => {
      expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
      expect(document.head.querySelector('link[rel="canonical"]')).toBe(native);
    });
  });
});
