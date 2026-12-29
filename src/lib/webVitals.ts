import { isBotUserAgent } from "@/lib/botDetection";

/**
 * Web Vitals tracker — captura LCP e CLS por rota e armazena
 * em localStorage (chave `mds_vitals`) para o painel admin.
 * Sem dependências externas: usa PerformanceObserver nativo.
 * Gera console.warn quando excede limites:
 *   - LCP > 2500ms ("needs-improvement"), > 4000ms ("poor")
 *   - CLS > 0.1   ("needs-improvement"), > 0.25 ("poor")
 */

export type VitalRecord = {
  route: string;
  metric: "LCP" | "CLS";
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  ts: number;
};

const KEY = "mds_vitals";
const MAX = 500;
const SESSION_KEY = "mds_vitals_session";

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "anon";
  }
}

// Envia para Supabase de forma assíncrona (não bloqueia render).
async function sendToSupabase(rec: VitalRecord) {
  try {
    const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : null;
    if (isBotUserAgent(userAgent)) return;
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.from("web_vitals").insert({
      route: rec.route.slice(0, 300),
      metric: rec.metric,
      value: rec.value,
      rating: rec.rating,
      session_id: getSessionId(),
      user_agent: userAgent?.slice(0, 300) ?? null,
    });
  } catch {
    /* noop — falha de rede não pode quebrar UX */
  }
}

const LCP_NI = 2500;
const LCP_POOR = 4000;
const CLS_NI = 0.1;
const CLS_POOR = 0.25;

function rate(metric: "LCP" | "CLS", v: number): VitalRecord["rating"] {
  if (metric === "LCP") return v <= LCP_NI ? "good" : v <= LCP_POOR ? "needs-improvement" : "poor";
  return v <= CLS_NI ? "good" : v <= CLS_POOR ? "needs-improvement" : "poor";
}

function persist(rec: VitalRecord) {
  try {
    const raw = localStorage.getItem(KEY);
    const arr: VitalRecord[] = raw ? JSON.parse(raw) : [];
    arr.push(rec);
    const trimmed = arr.length > MAX ? arr.slice(arr.length - MAX) : arr;
    localStorage.setItem(KEY, JSON.stringify(trimmed));
  } catch {
    /* noop */
  }
  if (rec.rating !== "good") {
    // eslint-disable-next-line no-console
    console.warn(`[web-vitals] ${rec.metric} ${rec.value.toFixed(3)} (${rec.rating}) em ${rec.route}`);
  }
  // Persistência remota (best-effort).
  void sendToSupabase(rec);
}

export function getVitals(): VitalRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as VitalRecord[]) : [];
  } catch {
    return [];
  }
}

export function clearVitals() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
}

let started = false;

/** Inicia coleta global. Idempotente. */
export function initWebVitals() {
  if (started || typeof window === "undefined") return;
  if (typeof PerformanceObserver === "undefined") return;
  started = true;

  const route = () => window.location.pathname;

  // LCP — registra o último candidato quando a página fica oculta/descarregada.
  let lastLCP = 0;
  try {
    const lcpObs = new PerformanceObserver((list) => {
      const entries = list.getEntries() as PerformanceEntry[];
      const last = entries[entries.length - 1] as PerformanceEntry & { startTime: number };
      if (last) lastLCP = last.startTime;
    });
    lcpObs.observe({ type: "largest-contentful-paint", buffered: true } as PerformanceObserverInit);
  } catch {
    /* ignore */
  }

  // CLS — soma layout-shifts sem input recente.
  let cls = 0;
  try {
    const clsObs = new PerformanceObserver((list) => {
      for (const e of list.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput?: boolean }>) {
        if (!e.hadRecentInput) cls += e.value;
      }
    });
    clsObs.observe({ type: "layout-shift", buffered: true } as PerformanceObserverInit);
  } catch {
    /* ignore */
  }

  const flush = () => {
    if (lastLCP > 0) {
      persist({ route: route(), metric: "LCP", value: Math.round(lastLCP), rating: rate("LCP", lastLCP), ts: Date.now() });
      lastLCP = 0;
    }
    if (cls > 0) {
      persist({ route: route(), metric: "CLS", value: +cls.toFixed(3), rating: rate("CLS", cls), ts: Date.now() });
      cls = 0;
    }
  };

  // SPA: ao navegar, descarrega métricas da rota anterior.
  let currentPath = route();
  const checkRoute = () => {
    const p = route();
    if (p !== currentPath) {
      flush();
      currentPath = p;
    }
  };
  window.addEventListener("popstate", checkRoute);
  // Patch pushState/replaceState para detectar navegação react-router.
  for (const m of ["pushState", "replaceState"] as const) {
    const orig = history[m];
    history[m] = function (this: History, ...args: Parameters<typeof orig>) {
      const r = orig.apply(this, args);
      setTimeout(checkRoute, 0);
      return r;
    } as typeof orig;
  }

  // Fim de sessão / aba escondida — descarrega tudo.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  window.addEventListener("pagehide", flush);
}