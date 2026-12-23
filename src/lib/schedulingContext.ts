/**
 * Contexto de agendamento (#agendamento / #triagem).
 *
 * Captura serviço, sintoma/equipamento, cidade e bairro a partir da rota atual
 * + localização silenciosa (geo/IP) já persistida, sem inventar dados.
 * O snapshot é guardado em sessionStorage para que, ao recarregar a página com
 * o hash de agendamento, a triagem reabra exatamente com o mesmo contexto.
 */
import { detectRouteContext } from "@/lib/routeContext";
import { getUserLocation } from "@/lib/userLocation";
import { getUtms } from "@/lib/utm";

const KEY = "mds_scheduling_ctx_v1";
const TTL_MS = 6 * 60 * 60 * 1000; // 6h

export interface SchedulingContext {
  path: string;
  service?: string;
  subService?: string;
  city?: string;
  neighborhood?: string;
  /** Origem da cidade/bairro: rota, geo/IP salvo ou nenhuma. */
  locationSource?: "page" | "stored" | "none";
  savedAt: number;
}

export const buildSchedulingContext = (selection: { city?: string; neighborhood?: string } = {}): SchedulingContext => {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const route = detectRouteContext(path);
  const stored = typeof window !== "undefined" ? getUserLocation() : null;

  const city = selection.city || route.city || stored?.city || undefined;
  // Não mistura bairro de outra cidade (ou IP antigo) com escolha explícita.
  const neighborhood = selection.city ? selection.neighborhood
    : route.city ? route.neighborhood
    : stored?.neighborhood || undefined;
  const locationSource: SchedulingContext["locationSource"] = selection.city || route.city
    ? "page"
    : stored?.city
      ? "stored"
      : "none";

  return {
    path,
    service: route.service,
    subService: route.subService,
    city,
    neighborhood,
    locationSource,
    savedAt: Date.now(),
  };
};

export const saveSchedulingContext = (ctx: SchedulingContext) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(ctx));
  } catch {
    /* noop */
  }
};

/** Lê o snapshot; descarta se expirado ou de outra rota. */
export const loadSchedulingContext = (path?: string): SchedulingContext | null => {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SchedulingContext;
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > TTL_MS) {
      sessionStorage.removeItem(KEY);
      return null;
    }
    const current = path ?? (typeof window !== "undefined" ? window.location.pathname : "");
    if (current && parsed.path && parsed.path !== current) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const clearSchedulingContext = () => {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
};

/** Parâmetros de analytics derivados do contexto (rota + UTM/campanha). */
export const schedulingTrackParams = (ctx: SchedulingContext) => ({
  service: ctx.service,
  equipmentType: ctx.subService,
  city: ctx.city,
  neighborhood: ctx.neighborhood,
  page_path: ctx.path,
  location_source: ctx.locationSource,
  ...getUtms(),
});

/**
 * URL de fallback: mesma rota + hash de agendamento, para abrir a triagem em
 * nova aba caso o popup seja bloqueado ou falhe ao montar. O contexto viaja
 * pelo snapshot em sessionStorage (mesma origem), sem inventar cidade/bairro
 * na query nem disparar validações de link incompleto.
 */
export const schedulingFallbackUrl = (ctx: SchedulingContext): string => {
  const search = typeof window !== "undefined" ? window.location.search : "";
  return `${ctx.path}${search}#agendamento`;
};
