/**
 * Captura e persistência de UTMs / origem de tráfego.
 *
 * Objetivo: garantir que os parâmetros de campanha da URL de entrada
 * (utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, ref)
 * sejam preservados e anexados a TODOS os eventos GA4/dataLayer disparados
 * depois — inclusive em cliques de WhatsApp, ligação e QR code, que navegam
 * para fora do site.
 *
 * - first-touch: primeira origem da sessão (nunca sobrescrita)
 * - last-touch: origem mais recente (atualizada quando a URL traz UTMs novos)
 */

export type UtmData = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  referrer?: string;
  landing_page?: string;
  captured_at?: number;
};

const LAST_KEY = "mds_utm_last";
const FIRST_KEY = "mds_utm_first";
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
] as const;

const read = (key: string): UtmData => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as UtmData) : {};
  } catch {
    return {};
  }
};

const write = (key: string, data: UtmData) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* noop */
  }
};

/** Lê os UTMs da URL atual (vazio se não houver nenhum). */
export function readUtmsFromUrl(search = typeof window !== "undefined" ? window.location.search : ""): UtmData {
  const out: UtmData = {};
  try {
    const params = new URLSearchParams(search);
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) out[k] = v.slice(0, 120);
    }
  } catch {
    /* noop */
  }
  return out;
}

/**
 * Deve ser chamado no boot do app (e em cada troca de rota).
 * Persiste first-touch e last-touch quando a URL trouxer campanha.
 */
export function captureUtms(): UtmData {
  if (typeof window === "undefined") return {};
  const fromUrl = readUtmsFromUrl();
  const hasAny = Object.keys(fromUrl).length > 0;
  if (!hasAny) return read(LAST_KEY);

  const enriched: UtmData = {
    ...fromUrl,
    referrer: document.referrer ? document.referrer.slice(0, 200) : undefined,
    landing_page: window.location.pathname,
    captured_at: Date.now(),
  };
  write(LAST_KEY, enriched);
  if (Object.keys(read(FIRST_KEY)).length === 0) write(FIRST_KEY, enriched);
  return enriched;
}

/** UTMs persistidos (last-touch) + first-touch achatado para os eventos. */
export function getUtms(): Record<string, string | number | undefined> {
  if (typeof window === "undefined") return {};
  const last = read(LAST_KEY);
  const first = read(FIRST_KEY);
  return {
    ...last,
    first_utm_source: first.utm_source,
    first_utm_medium: first.utm_medium,
    first_utm_campaign: first.utm_campaign,
  };
}

/**
 * Anexa os UTMs persistidos a uma URL de saída (wa.me, tel:, QR code),
 * sem sobrescrever parâmetros já presentes no link.
 */
export function appendUtms(url: string): string {
  try {
    if (!url || url.startsWith("tel:") || url.startsWith("mailto:")) return url;
    const u = new URL(url, typeof window !== "undefined" ? window.location.origin : "https://www.mestredosservicos.com.br");
    const utms = read(LAST_KEY);
    for (const k of UTM_KEYS) {
      const v = utms[k];
      if (v && !u.searchParams.has(k)) u.searchParams.set(k, v);
    }
    return u.toString();
  } catch {
    return url;
  }
}
