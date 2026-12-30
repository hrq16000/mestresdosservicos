/**
 * Pixel Meta (Facebook/Instagram Ads) da Mestre dos Serviços.
 *
 * - Dataset próprio criado em 29/12/2026 (ID público abaixo);
 *   `VITE_META_PIXEL_ID` sobrescreve quando configurado.
 * - Padrão 0WEB: dispara na visita, salvo rejeição explícita no banner
 *   (`mds_consent === "denied"`). Sem gate de aceite prévio.
 * - `Lead` somente após cadastro confirmado no backend
 *   (insert em `quiz_submissions`), nunca no clique.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const FALLBACK_PIXEL_ID = "1454380309808636";
const PIXEL_ID =
  (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim() ||
  FALLBACK_PIXEL_ID;

let initialized = false;
let lastPageViewPath = "";

function hasRejected(): boolean {
  try {
    return localStorage.getItem("mds_consent") === "denied";
  } catch {
    return false;
  }
}

/** Inicializa o pixel salvo rejeição explícita. Idempotente. */
export function initMetaPixel(): boolean {
  if (typeof window === "undefined" || !PIXEL_ID || hasRejected()) return false;
  if (initialized && typeof window.fbq === "function") return true;
  try {
    if (typeof window.fbq !== "function") {
      // Snippet oficial da Meta: antes do fbevents.js carregar, enfileira;
      // depois que ele carrega, despacha via callMethod. Sem o callMethod,
      // eventos disparados após o load (ex.: Lead pós-cadastro) ficam presos
      // na fila e nunca chegam à Meta — foi o bug de 29/12/2026.
      const fbq = function (...args: unknown[]) {
        const self = fbq as unknown as {
          callMethod?: (...a: unknown[]) => void;
          queue?: unknown[][];
        };
        if (self.callMethod) self.callMethod(...args);
        else self.queue?.push(args);
      } as unknown as Window["fbq"] & {
        queue: unknown[][];
        loaded?: boolean;
        version?: string;
        push?: unknown;
        callMethod?: (...a: unknown[]) => void;
      };
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.push = fbq;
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

/** PageView na visita (landing/quiz), uma vez por caminho. */
export function trackMetaPageView(): void {
  try {
    if (!initMetaPixel()) return;
    const path = window.location.pathname + window.location.search;
    if (path === lastPageViewPath) return;
    lastPageViewPath = path;
    window.fbq?.("track", "PageView");
  } catch {
    /* noop — tracking nunca quebra a página */
  }
}

/**
 * Evento padrão `Lead`. Chamar apenas depois do insert confirmado
 * do cadastro (quiz_submissions). Rejeição explícita é no-op.
 */
export function trackMetaLead(params: Record<string, unknown> = {}): void {
  try {
    if (!initMetaPixel()) return;
    window.fbq?.("track", "Lead", params);
  } catch {
    /* noop */
  }
}
