/**
 * Util simples anti-spam para formulários e CTAs do WhatsApp:
 *  - Honeypot: campo escondido que bots preenchem; humanos não.
 *  - Rate-limit por escopo via localStorage (com fallback memória).
 *  - Tempo mínimo desde montagem (bots costumam enviar < 1.5s).
 */
const memStore = new Map<string, number>();

function now() {
  return Date.now();
}

function read(key: string): number {
  try {
    const v = localStorage.getItem(key);
    if (v) return Number(v) || 0;
  } catch {}
  return memStore.get(key) ?? 0;
}

function write(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value));
  } catch {}
  memStore.set(key, value);
}

/** Retorna ms restantes ou 0 se já pode enviar. */
export function checkRateLimit(scope: string, intervalMs = 10_000): number {
  const last = read(`as_rl_${scope}`);
  const remaining = last + intervalMs - now();
  return remaining > 0 ? remaining : 0;
}

export function markRateLimit(scope: string) {
  write(`as_rl_${scope}`, now());
}

/**
 * Valida tentativa: honeypot vazio + tempo mínimo + rate limit ok.
 * Retorna { ok, reason } — não revele o motivo ao usuário (apenas use ok).
 */
export function validateAttempt(opts: {
  honeypot?: string;
  mountedAt: number;
  scope: string;
  minElapsedMs?: number;
  intervalMs?: number;
}): { ok: boolean; reason?: "honeypot" | "too_fast" | "rate_limited"; waitMs?: number } {
  if (opts.honeypot && opts.honeypot.trim().length > 0) {
    return { ok: false, reason: "honeypot" };
  }
  const minElapsed = opts.minElapsedMs ?? 1500;
  if (now() - opts.mountedAt < minElapsed) {
    return { ok: false, reason: "too_fast" };
  }
  const wait = checkRateLimit(opts.scope, opts.intervalMs ?? 10_000);
  if (wait > 0) return { ok: false, reason: "rate_limited", waitMs: wait };
  return { ok: true };
}

/** Estilo inline para inputs honeypot — fora da viewport e não-tabuláveis. */
export const honeypotStyle: React.CSSProperties = {
  position: "absolute",
  left: "-10000px",
  top: "auto",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  opacity: 0,
  pointerEvents: "none",
};