import { Component, type ErrorInfo, type ReactNode } from "react";
import { logFrontendError } from "@/lib/errorMonitor";

interface Props {
  children: ReactNode;
  /**
   * Fallback opcional. Quando informado, substitui a UI padrão de "Ops!"
   * — útil para boundaries internos (ex.: TooltipProvider) onde queremos
   * degradar silenciosamente sem quebrar o restante da página.
   */
  fallback?: ReactNode | ((error: Error) => ReactNode);
  /** Rótulo opcional para identificar o boundary no log. */
  boundary?: string;
}
interface State {
  hasError: boolean;
  error?: Error;
  /** Protocolo curto do incidente, exibido no fallback e enviado no WhatsApp. */
  protocol?: string;
}

/**
 * Boundary global de renderização. Intercepta exceções de qualquer rota,
 * registra via errorMonitor (localStorage + console + best-effort backend)
 * e exibe um fallback amigável em PT-BR ao invés de tela branca.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    const protocol = `ERR-${Date.now().toString(36).toUpperCase()}`;
    return { hasError: true, error, protocol };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logFrontendError({
      type: "render",
      message: `${this.props.boundary ? `[${this.props.boundary}] ` : ""}${error.message}${
        this.state.protocol ? ` (protocolo ${this.state.protocol})` : ""
      }`,
      stack: error.stack,
      componentStack: info.componentStack ?? undefined,
      url: typeof window !== "undefined" ? window.location.href : "",
    });
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: undefined, protocol: undefined });
  };

  private handleHome = () => {
    window.location.href = "/";
  };

  /** Abre o WhatsApp já com rota e protocolo do erro no texto. */
  private handleSupport = () => {
    const route =
      typeof window !== "undefined" ? window.location.pathname + window.location.search : "/";
    const protocol = this.state.protocol ?? "ERR-SEM-PROTOCOLO";
    const text = `Olá! Encontrei um erro no site.%0A%0AProtocolo: ${protocol}%0APágina: ${route}%0A%0APodem me ajudar?`;
    // quiz-allowed: fallback de erro — a app quebrou, o quiz/interceptor não está disponível
    window.open(`https://wa.me/5541997452053?text=${text}`, "_blank", "noopener");
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback !== undefined) {
      return typeof this.props.fallback === "function"
        ? (this.props.fallback as (e: Error) => ReactNode)(this.state.error ?? new Error("render error"))
        : this.props.fallback;
    }
    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#f8fafc",
          color: "#0f172a",
        }}
      >
        <div style={{ maxWidth: 480, textAlign: "center" }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            Ops! Algo deu errado
          </h1>
          <p style={{ fontSize: 16, marginBottom: 8 }}>
            Tivemos um problema ao carregar esta página. Já registramos o erro.
          </p>
          <p style={{ fontSize: 14, marginBottom: 8, color: "#475569" }}>
            Você pode tentar novamente, voltar à página inicial ou falar com a
            equipe informando o protocolo abaixo.
          </p>
          <p style={{ fontSize: 13, marginBottom: 24, color: "#475569" }}>
            Protocolo: <strong>{this.state.protocol ?? "—"}</strong>
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={this.handleSupport}
              data-testid="error-support-whatsapp"
              style={{
                padding: "10px 18px",
                background: "#25D366",
                color: "#0b2e13",
                border: 0,
                borderRadius: 8,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Falar no WhatsApp
            </button>
            <button
              type="button"
              onClick={this.handleRetry}
              style={{
                padding: "10px 18px",
                background: "#1e3a5f",
                color: "#fff",
                border: 0,
                borderRadius: 8,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Tentar novamente
            </button>
            <button
              type="button"
              onClick={this.handleHome}
              style={{
                padding: "10px 18px",
                background: "#fff",
                color: "#1e3a5f",
                border: "1px solid #1e3a5f",
                borderRadius: 8,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Voltar ao início
            </button>
          </div>
          {import.meta.env.DEV && this.state.error ? (
            <pre
              style={{
                textAlign: "left",
                marginTop: 24,
                fontSize: 12,
                background: "#0f172a",
                color: "#f1f5f9",
                padding: 12,
                borderRadius: 8,
                overflow: "auto",
                maxHeight: 240,
              }}
            >
              {this.state.error.message}
              {"\n"}
              {this.state.error.stack}
            </pre>
          ) : null}
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;