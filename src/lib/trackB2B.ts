/**
 * Rastreamento B2B: dispara trackClick (dataLayer/GA) e persiste em
 * b2b_events para o dashboard interno do /admin/leads-b2b.
 * LGPD: persiste somente metadados não pessoais.
 */
import { supabase } from "@/integrations/supabase/client";
import { trackClick } from "@/lib/track";
import { isBotUserAgent } from "@/lib/botDetection";

const SESSION_KEY = "mds_b2b_session";

const getSessionId = (): string => {
  if (typeof window === "undefined") return "ssr";
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const id = `b2b_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return "anon";
  }
};

export type B2BEventName =
  | "b2b_whatsapp_click"
  | "b2b_intake_open"
  | "b2b_intake_submit"
  | "pmoc_signup"
  | "pmoc_pdf_download"
  | "b2b_case_open_chamado"
  | "b2b_status_lookup";

export interface B2BEventInput {
  event: B2BEventName;
  segment?: string | null;
  protocol?: string | null;
  metadata?: Record<string, unknown>;
}

export const trackB2B = async (e: B2BEventInput) => {
  try {
    // 1) dataLayer/GA via helper existente
    trackClick({
      event: e.event,
      category: "b2b",
      label: e.segment ?? undefined,
      ...e.metadata,
    });
    // 2) Persiste em b2b_events (best-effort, não bloqueia UI)
    if (typeof window === "undefined") return;
    const userAgent = navigator.userAgent;
    if (isBotUserAgent(userAgent)) return;
    await supabase.from("b2b_events").insert([
      {
        event_name: e.event as string,
        segment: e.segment ?? null,
        protocol: e.protocol ?? null,
        page_path: window.location.pathname,
        session_id: getSessionId(),
        user_agent: userAgent.slice(0, 300),
        metadata: (e.metadata ?? {}) as unknown as never,
      },
    ]);
  } catch {
    /* noop — tracking nunca quebra UX */
  }
};