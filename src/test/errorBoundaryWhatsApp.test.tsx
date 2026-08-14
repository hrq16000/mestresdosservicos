import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { buildWhatsAppUrl, openWhatsApp } from "@/lib/whatsappOpen";

const Boom = () => {
  throw new Error("falha proposital");
};

const renderBroken = () => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  render(
    <ErrorBoundary>
      <Boom />
    </ErrorBoundary>,
  );
  spy.mockRestore();
};

afterEach(() => vi.restoreAllMocks());

describe("ErrorBoundary — suporte via WhatsApp", () => {
  it("abre o WhatsApp com rota e protocolo quando o popup é permitido", () => {
    const open = vi.spyOn(window, "open").mockReturnValue({} as Window);
    renderBroken();
    fireEvent.click(screen.getByTestId("error-support-whatsapp"));
    expect(open).toHaveBeenCalledTimes(1);
    const url = open.mock.calls[0][0] as string;
    expect(url).toContain("https://wa.me/5541997452053");
    expect(decodeURIComponent(url)).toContain("Protocolo: ERR-");
    expect(screen.queryByTestId("error-support-whatsapp-link")).toBeNull();
  });

  it("renderiza link clicável quando o navegador bloqueia o window.open", () => {
    vi.spyOn(window, "open").mockReturnValue(null);
    renderBroken();
    fireEvent.click(screen.getByTestId("error-support-whatsapp"));
    const link = screen.getByTestId("error-support-whatsapp-link") as HTMLAnchorElement;
    expect(link.href).toContain("https://wa.me/5541997452053");
  });

  it("helper devolve false quando window.open lança", () => {
    vi.spyOn(window, "open").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(openWhatsApp("teste")).toBe(false);
  });

  it("buildWhatsAppUrl codifica o texto", () => {
    expect(buildWhatsAppUrl("olá mundo")).toBe(
      "https://wa.me/5541997452053?text=ol%C3%A1%20mundo",
    );
  });
});

describe("gate do quiz-interceptor", () => {
  it("o helper carrega a marcação // quiz-allowed", () => {
    const src = readFileSync("src/lib/whatsappOpen.ts", "utf8");
    const lines = src.split("\n");
    const idx = lines.findIndex((l) => /window\.open\s*\(/.test(l) && !/@returns/.test(l));
    expect(idx).toBeGreaterThan(-1);
    expect(`${lines[idx - 1]}${lines[idx - 2] ?? ""}`).toContain("quiz-allowed");
  });

  it("ErrorBoundary não chama window.open(wa.me) diretamente", () => {
    const src = readFileSync("src/components/ErrorBoundary.tsx", "utf8");
    expect(/window\.open\s*\(\s*[`'"]https:\/\/wa\.me/.test(src)).toBe(false);
    expect(src).toContain("@/lib/whatsappOpen");
  });
});
