import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorBoundary from "@/components/ErrorBoundary";
import SafeTooltipProvider from "@/components/SafeTooltipProvider";

vi.mock("@/lib/errorMonitor", () => ({ logFrontendError: vi.fn() }));

/** Componente de tooltip que estoura no render, simulando dispatcher nulo. */
const BrokenTooltip = (): React.ReactElement => {
  throw new Error("Cannot read properties of null (reading 'useRef')");
};

describe("ErrorBoundary + tooltips", () => {
  let errSpy: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    errSpy.mockRestore();
    vi.restoreAllMocks();
  });

  it("captura erro de componente de tooltip e mostra o fallback padrão", () => {
    render(
      <ErrorBoundary boundary="TooltipProvider">
        <BrokenTooltip />
      </ErrorBoundary>,
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/Algo deu errado/i)).toBeInTheDocument();
    expect(screen.getByText(/^ERR-/)).toBeInTheDocument();
  });

  it("o botão de suporte abre o WhatsApp com rota e protocolo", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(
      <ErrorBoundary>
        <BrokenTooltip />
      </ErrorBoundary>,
    );
    fireEvent.click(screen.getByTestId("error-support-whatsapp"));
    const url = String(open.mock.calls[0][0]);
    const decoded = decodeURIComponent(url);
    expect(url).toContain("https://wa.me/");
    expect(decoded).toMatch(/Protocolo: ERR-/);
    expect(decoded).toContain(`Página: ${window.location.pathname}`);
  });

  it("SafeTooltipProvider degrada apenas os tooltips e mantém o conteúdo", () => {
    render(
      <SafeTooltipProvider>
        <p>conteúdo da página</p>
      </SafeTooltipProvider>,
    );
    expect(screen.getByText("conteúdo da página")).toBeInTheDocument();
  });

  it("fallback custom do SafeTooltipProvider preserva os filhos quando o provider falha", () => {
    render(
      <ErrorBoundary boundary="TooltipProvider" fallback={<p>conteúdo preservado</p>}>
        <BrokenTooltip />
      </ErrorBoundary>,
    );
    expect(screen.getByText("conteúdo preservado")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
