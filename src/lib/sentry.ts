import * as Sentry from "@sentry/react";

/**
 * Inicializa o Sentry quando VITE_SENTRY_DSN está configurado.
 * Captura stack traces, breadcrumbs e marca release/route via tags globais.
 * Sem DSN, vira no-op (o errorMonitor segue funcionando localmente).
 */
export function initSentry() {
  if (typeof window === "undefined") return;
  const env = (import.meta as unknown as { env?: Record<string, string> }).env ?? {};
  const dsn = env.VITE_SENTRY_DSN;
  if (!dsn) return;

  const release = env.VITE_APP_RELEASE || "dev";
  try {
    Sentry.init({
      dsn,
      release,
      environment: env.MODE || "production",
      tracesSampleRate: 0.05,
      replaysSessionSampleRate: 0,
      replaysOnErrorSampleRate: 0.1,
      integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
    });
    Sentry.setTag("release", release);
    Sentry.setTag("route", window.location.pathname);

    // Atualiza tag de rota em mudanças SPA
    const updateRoute = () => Sentry.setTag("route", window.location.pathname);
    const _push = history.pushState;
    history.pushState = function (...args) {
      const r = _push.apply(this, args as Parameters<typeof history.pushState>);
      queueMicrotask(updateRoute);
      return r;
    };
    window.addEventListener("popstate", updateRoute);

    // Expõe shim consumido pelo errorMonitor
    (window as unknown as { Sentry?: typeof Sentry }).Sentry = Sentry;
  } catch (err) {
    console.warn("[sentry] init falhou", err);
  }
}