/**
 * Monitoramento leve de erros do frontend.
 * - Persiste últimas N ocorrências em localStorage (consultável no /admin).
 * - Encaminha para console.error.
 * - Envia best-effort para a edge function notify-admin quando disponível
 *   (silenciosamente ignora falhas para não criar loops).
 * - Detecta "tela branca" pós-mount após 4s sem conteúdo renderizado no shell.
 */


export type FrontendErrorType =
  | "render"
  | "window"
  | "promise"
  | "blank-screen"
  | "chunk-load";

export interface FrontendErrorRecord {
  type: FrontendErrorType;
  message: string;
  stack?: string;
  componentStack?: string;
  url: string;
  userAgent?: string;
  timestamp: string;
  release?: string;
  route?: string;
  userId?: string | null;
  userEmail?: string | null;
  device?: {
    platform?: string;
    viewport?: string;
    dpr?: number;
    online?: boolean;
    connection?: string;
  };
  prefs?: {
    lang?: string;
    timezone?: string;
    reducedMotion?: boolean;
    colorScheme?: "light" | "dark";
  };
}

const STORAGE_KEY = "mds:frontend-errors";
const MAX_RECORDS = 25;
let notified = false;
let cachedUser: { id: string; email: string | null } | null = null;

// Anti-spam: 3 ocorrências do MESMO type em 5 min escalam alerta; demais
// dentro da janela ficam registradas mas não disparam WhatsApp/e-mail.
const ESCALATION_THRESHOLD = 3;
const ESCALATION_WINDOW_MS = 5 * 60 * 1000;
const ALERT_COOLDOWN_MS = 30 * 60 * 1000;
const recentByType = new Map<FrontendErrorType, number[]>();
const lastAlertByType = new Map<FrontendErrorType, number>();

function shouldEscalate(type: FrontendErrorType): boolean {
  const now = Date.now();
  const arr = (recentByType.get(type) ?? []).filter(
    (t) => now - t < ESCALATION_WINDOW_MS,
  );
  arr.push(now);
  recentByType.set(type, arr);
  if (arr.length < ESCALATION_THRESHOLD) return false;
  const last = lastAlertByType.get(type) ?? 0;
  if (now - last < ALERT_COOLDOWN_MS) return false;
  lastAlertByType.set(type, now);
  return true;
}

const RELEASE =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_APP_RELEASE) ||
  "dev";

const CRITICAL_TYPES: FrontendErrorType[] = ["render", "blank-screen", "chunk-load"];

function collectDevice(): FrontendErrorRecord["device"] {
  if (typeof window === "undefined") return undefined;
  const nav = navigator as Navigator & {
    connection?: { effectiveType?: string };
  };
  return {
    platform: nav.platform,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    dpr: window.devicePixelRatio,
    online: nav.onLine,
    connection: nav.connection?.effectiveType,
  };
}

function collectPrefs(): FrontendErrorRecord["prefs"] {
  if (typeof window === "undefined") return undefined;
  return {
    lang: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    reducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    colorScheme: window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  };
}

async function refreshCachedUser() {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
      cachedUser = { id: data.user.id, email: data.user.email ?? null };
    } else {
      cachedUser = null;
    }
  } catch {
    /* noop */
  }
}

function readRecords(): FrontendErrorRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRecords(records: FrontendErrorRecord[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(records.slice(-MAX_RECORDS)),
    );
  } catch {
    /* quota cheia → ignora */
  }
}

export function getFrontendErrors(): FrontendErrorRecord[] {
  return readRecords();
}

export function clearFrontendErrors() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* noop */
  }
}

export function logFrontendError(
  partial: Omit<FrontendErrorRecord, "timestamp" | "userAgent"> & {
    userAgent?: string;
    timestamp?: string;
  },
) {
  const record: FrontendErrorRecord = {
    timestamp: partial.timestamp ?? new Date().toISOString(),
    userAgent:
      partial.userAgent ??
      (typeof navigator !== "undefined" ? navigator.userAgent : ""),
    type: partial.type,
    message: partial.message?.slice(0, 1000) ?? "unknown",
    stack: partial.stack?.slice(0, 4000),
    componentStack: partial.componentStack?.slice(0, 4000),
    url: partial.url,
    release: partial.release ?? RELEASE,
    route:
      partial.route ??
      (typeof window !== "undefined"
        ? window.location.pathname + window.location.search
        : ""),
    userId: partial.userId ?? cachedUser?.id ?? null,
    userEmail: partial.userEmail ?? cachedUser?.email ?? null,
    device: partial.device ?? collectDevice(),
    prefs: partial.prefs ?? collectPrefs(),
  };

  // Console
  // eslint-disable-next-line no-console
  console.error("[frontend-error]", record);

  // Persistência local
  const records = readRecords();
  records.push(record);
  writeRecords(records);

  // Sentry shim — se houver SDK carregado no window, encaminha. Mantém código
  // pronto para plugar @sentry/react no futuro sem refator.
  try {
    const w = window as unknown as {
      Sentry?: {
        captureException?: (e: unknown, ctx?: unknown) => void;
        captureMessage?: (m: string, ctx?: unknown) => void;
      };
    };
    if (w.Sentry?.captureMessage) {
      w.Sentry.captureMessage(`[${record.type}] ${record.message}`, {
        level: CRITICAL_TYPES.includes(record.type) ? "error" : "warning",
        tags: { release: record.release, route: record.route },
        extra: record,
      });
    }
  } catch {
    /* noop */
  }

  // Best-effort backend (não bloqueia / não estoura erros)
  void sendToBackend(record);
}

async function sendToBackend(record: FrontendErrorRecord) {
  try {
    const critical = CRITICAL_TYPES.includes(record.type);
    const escalate = critical && shouldEscalate(record.type);
    const { invokeFunction } = await import("@/lib/invokeFunction");
    await invokeFunction("notify-admin", {
      body: {
        type: "frontend_error",
        kind: "frontend_error",
        alertEmail: escalate,
        alertWhatsApp: escalate,
        escalation: escalate
          ? {
              threshold: ESCALATION_THRESHOLD,
              windowMinutes: ESCALATION_WINDOW_MS / 60000,
              occurrences: recentByType.get(record.type)?.length ?? 1,
            }
          : undefined,
        record,
      },
    });
  } catch {
    /* silencioso */
  }
}

/** Detecta conteúdo real no shell SSR, sem contar scripts de hidratação ou SEO. */
export function isAppShellEmpty(doc: Document): boolean {
  const legacyRoot = doc.getElementById("root");
  if (legacyRoot) return legacyRoot.childElementCount === 0;

  // TanStack Start hidrata o documento inteiro (RootShell), não um #root Vite.
  if (!doc.body) return true;
  const hasContent = (node: Node): boolean => {
    if (node.nodeType === 3) return !!node.textContent?.trim();
    if (node.nodeType !== 1) return false;
    const element = node as Element;
    if (element.matches("script, style, link, meta, template, noscript, [hidden], [aria-hidden='true']")) {
      return false;
    }
    if (element.matches("img, svg, canvas, video, input, textarea, select")) {
      return true;
    }
    return Array.from(element.childNodes).some(hasContent);
  };

  return !Array.from(doc.body.childNodes).some(hasContent);
}

/**
 * Inicializa listeners globais. Idempotente.
 */
export function initErrorMonitor() {
  if (typeof window === "undefined") return;
  if ((window as unknown as { __mdsErrorMonitor?: boolean }).__mdsErrorMonitor) return;
  (window as unknown as { __mdsErrorMonitor?: boolean }).__mdsErrorMonitor = true;

  // Auth/Supabase não participa da primeira dobra: inicializa em idle.
  const bootstrapAuth = () => {
    void import("@/integrations/supabase/client")
      .then(({ supabase }) => {
        void refreshCachedUser();
        supabase.auth.onAuthStateChange(() => {
          void refreshCachedUser();
        });
      })
      .catch(() => {});
  };
  const idleWindow = window as unknown as {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  };
  if (idleWindow.requestIdleCallback) {
    idleWindow.requestIdleCallback(bootstrapAuth, { timeout: 8000 });
  } else {
    window.setTimeout(bootstrapAuth, 5000);
  }

  window.addEventListener("error", (event) => {
    const message = event.message || "window error";
    const isChunk = /Loading chunk|ChunkLoadError|dynamically imported module/i.test(
      message,
    );
    logFrontendError({
      type: isChunk ? "chunk-load" : "window",
      message,
      stack: event.error?.stack,
      url: window.location.href,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason as unknown;
    let message = "unhandled rejection";
    let stack: string | undefined;
    if (reason instanceof Error) {
      message = reason.message;
      stack = reason.stack;
    } else if (typeof reason === "string") {
      message = reason;
    } else {
      try {
        message = JSON.stringify(reason);
      } catch {
        /* noop */
      }
    }
    logFrontendError({
      type: "promise",
      message,
      stack,
      url: window.location.href,
    });
  });

  // Detector de tela branca: 4s após inicialização, se o shell estiver vazio,
  // registra incidente. Roda só uma vez.
  const checkBlank = () => {
    if (notified) return;
    if (isAppShellEmpty(document)) {
      notified = true;
      logFrontendError({
        type: "blank-screen",
        message: "Shell vazio após 4s — possível tela branca",
        url: window.location.href,
      });
    }
  };
  window.setTimeout(checkBlank, 4000);
}