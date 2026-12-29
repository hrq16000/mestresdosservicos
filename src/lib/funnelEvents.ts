import { supabase } from "@/integrations/supabase/client";
import { getUtms } from "@/lib/utm";
import { isBotUserAgent } from "@/lib/botDetection";

/**
 * Persistência server-side dos eventos do funil de WhatsApp.
 *
 * Allowlist fechada — o CHECK constraint da tabela `click_events` aceita
 * exatamente estes quatro tipos. Cliente público só tem INSERT.
 */
export type FunnelEventType =
  | "wa_funnel_open"
  | "wa_funnel_step"
  | "wa_funnel_submit"
  | "wa_click";

const FUNNEL_STAGE: Record<FunnelEventType, string> = {
  wa_funnel_open: "open",
  wa_funnel_step: "step",
  wa_funnel_submit: "submit",
  wa_click: "click",
};

const SESSION_KEY = "mds_funnel_session";

const sessionId = (): string => {
  try {
    const cached = sessionStorage.getItem(SESSION_KEY);
    if (cached) return cached;
    const id = `f_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return "anon";
  }
};

/** Dedupe em memória: mesma ação não pode gerar múltiplos registros. */
const recent = new Map<string, number>();
const DEDUPE_MS = 1200;

const isDuplicate = (key: string) => {
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 10_000) recent.delete(k);
  const prev = recent.get(key);
  if (prev && now - prev < DEDUPE_MS) return true;
  recent.set(key, now);
  return false;
};

export type FunnelEventInput = {
  eventType: FunnelEventType;
  ctaLocation?: string;
  viewportBucket?: string;
  attributionChannel?: string;
  service?: string;
  equipmentType?: string;
  city?: string;
  neighborhood?: string;
  metadata?: Record<string, unknown>;
};

export const persistFunnelEvent = (input: FunnelEventInput): void => {
  try {
    if (typeof window === "undefined") return;
    if (isBotUserAgent(typeof navigator !== "undefined" ? navigator.userAgent : null)) return;
    const path = window.location.pathname;
    const key = `${input.eventType}|${path}|${input.ctaLocation ?? ""}|${
      input.metadata?.step ?? ""
    }`;
    if (isDuplicate(key)) return;

    const utms = getUtms() as Record<string, string | undefined>;

    void supabase
      .from("click_events")
      .insert([
        {
          path,
          event_type: input.eventType,
          funnel_stage: FUNNEL_STAGE[input.eventType],
          cta_location: input.ctaLocation ?? null,
          viewport_bucket: input.viewportBucket ?? null,
          attribution_channel: input.attributionChannel ?? null,
          utm_source: utms.utm_source ?? null,
          utm_medium: utms.utm_medium ?? null,
          utm_campaign: utms.utm_campaign ?? null,
          service: input.service ?? null,
          equipment_type: input.equipmentType ?? null,
          city: input.city ?? null,
          neighborhood: input.neighborhood ?? null,
          session_id: sessionId(),
          metadata: JSON.parse(JSON.stringify(input.metadata ?? {})),
        },
      ])
      .then(undefined, () => {});
  } catch {
    /* tracking nunca pode quebrar a UI */
  }
};
