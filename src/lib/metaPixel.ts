/**
 * Pixel Meta (Facebook/Instagram Ads) parametrizado por ambiente.
 *
 * - ID vem de `VITE_META_PIXEL_ID`. Sem ID configurado, tudo é no-op:
 *   nenhum script é carregado e nenhum evento é disparado (nunca inventar ID).
 * - Só carrega/dispara com consentimento de analytics (`mds_consent ===
 *   "granted"`), mesmo critério de `src/lib/track.ts`.
 * - O evento de conversão `Lead` deve ser chamado SOMENTE após o cadastro
 *   confirmado no backend (insert em `quiz_submissions`), nunca no clique.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim();

let initialized = false;

function hasConsent(): boolean {
  try {
    return localStorage.getItem("mds_consent") === "granted";
  } catch {
    return false;
  }
}

/** Inicializa o pixel se houver ID e consentimento. Idempotente. */
export function initMetaPixel(): boolean {
  if (typeof window === "undefined" || !PIXEL_ID || !hasConsent()) return false;
  if (initialized && typeof window.fbq === "function") return true;
  try {
    if (typeof window.fbq !== "function") {
      const fbq = function (...args: unknown[]) {
        const queue = (fbq as unknown as { queue?: unknown[][] }).queue;
        if (queue) queue.push(args);
      } as unknown as Window["fbq"] & { queue: unknown[][]; loaded?: boolean; version?: string };
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      window.fbq = fbq;
      window._fbq = fbq;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    window.fbq?.("init", PIXEL_ID);
    initialized = true;
    return true;
  } catch {
    return false;
  }
}

/**
 * Dispara o evento padrão `Lead` do Meta.
 * Chamar apenas depois do insert confirmado do cadastro (quiz_submissions).
 * Sem ID/consentimento é no-op silencioso.
 */
export function trackMetaLead(params: Record<string, unknown> = {}): void {
  try {
    if (!initMetaPixel()) return;
    window.fbq?.("track", "Lead", params);
  } catch {
    /* noop — tracking nunca quebra o funil */
  }
}
