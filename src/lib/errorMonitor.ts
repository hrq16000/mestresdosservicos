/**
 * Monitoramento leve de erros do frontend.
 * - Persiste últimas N ocorrências em localStorage (consultável no /admin).
 * - Encaminha para console.error.
 * - Envia best-effort para a edge function notify-admin quando disponível
 *   (silenciosamente ignora falhas para não criar loops).
 * - Detecta "tela branca" pós-mount após 4s sem nodes renderizados no #root.
 */

import { supabase } from "@/integrations/supabase/client";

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
}

const STORAGE_KEY = "mds:frontend-errors";
const MAX_RECORDS = 25;
let notified = false;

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
  };

  // Console
  // eslint-disable-next-line no-console
  console.error("[frontend-error]", record);

  // Persistência local
  const records = readRecords();
  records.push(record);
  writeRecords(records);

  // Best-effort backend (não bloqueia / não estoura erros)
  void sendToBackend(record);
}

async function sendToBackend(record: FrontendErrorRecord) {
  try {
    await supabase.functions.invoke("notify-admin", {
      body: {
        kind: "frontend_error",
        record,
      },
    });
  } catch {
    /* silencioso */
  }
}

/**
 * Inicializa listeners globais. Idempotente.
 */
export function initErrorMonitor() {
  if (typeof window === "undefined") return;
  if ((window as unknown as { __mdsErrorMonitor?: boolean }).__mdsErrorMonitor) return;
  (window as unknown as { __mdsErrorMonitor?: boolean }).__mdsErrorMonitor = true;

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

  // Detector de tela branca: 4s após load, se #root ainda estiver vazio,
  // registra incidente. Roda só uma vez.
  const checkBlank = () => {
    if (notified) return;
    const root = document.getElementById("root");
    const empty = !root || root.childElementCount === 0;
    if (empty) {
      notified = true;
      logFrontendError({
        type: "blank-screen",
        message: "Root vazio após 4s — possível tela branca",
        url: window.location.href,
      });
    }
  };
  window.setTimeout(checkBlank, 4000);
}