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
      beforeSend(event, hint) {
        // Classifica falhas de carregamento de chunk e de hidratação para que
        // as regras de alerta do Sentry possam filtrar por `failure_type`.
        const msg =
          (hint?.originalException as Error | undefined)?.message ??
          event.exception?.values?.[0]?.value ??
          "";
        let failureType: string | null = null;
        if (/Failed to fetch dynamically imported module|Loading chunk|ChunkLoadError|Importing a module script failed/i.test(msg)) {
          failureType = "chunk_load";
        } else if (/Hydration failed|Text content does not match|did not match|Minified React error #(418|423|425)/i.test(msg)) {
          failureType = "hydration";
        }
        if (failureType) {
          event.tags = { ...event.tags, failure_type: failureType };
          event.level = "fatal";
          event.fingerprint = [failureType, "{{ default }}"];
        }
        return event;
      },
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