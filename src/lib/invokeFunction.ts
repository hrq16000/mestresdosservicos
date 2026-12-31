import { supabase } from "@/integrations/supabase/client";

/**
 * Camada única de invocação de funções de backend.
 *
 * As funções já trazidas para dentro do app (TanStack Start) são chamadas
 * via `/api/fn/<nome>`; as que continuam hospedadas fora (cron, MCP) caem
 * automaticamente no caminho antigo. A assinatura é a mesma de
 * `supabase.functions.invoke`, então os call sites não mudam.
 */
const PORTED = new Set([
  "notify-admin",
  "alert-selftest",
  "notify-b2b-lead",
  "pmoc-send-confirmation",
  "b2b-intake",
  "quiz-upload",
  "quiz-signed-upload",
  "quiz-delete",
  "os-status-lookup",
  "partner-self-service",
  "match-article-assets",
  "lighthouse-run",
  "sitemap-status",
  "staff-admin",
  "weekly-summary",
]);

/**
 * Funções que só fazem sentido com internet (ping de indexação, cron de SEO).
 * Em modo local elas são simuladas — nada sai da máquina.
 */
const EXTERNAL_ONLY = new Set(["indexnow-ping", "sitemap-refresh", "seo-cron-local"]);

function isLocalOffline(): boolean {
  const flag = String(import.meta.env.VITE_LOCAL_OFFLINE ?? "").toLowerCase();
  if (flag === "true" || flag === "1") return true;
  const url = String(import.meta.env.VITE_SUPABASE_URL ?? "");
  return url.includes("127.0.0.1") || url.includes("localhost");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type InvokeResult<T = any> = { data: T | null; error: { message: string } | null };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function invokeFunction<T = any>(
  name: string,
  options?: { body?: unknown },
): Promise<InvokeResult<T>> {
  if (isLocalOffline() && EXTERNAL_ONLY.has(name)) {
    console.log(`[offline-mock] ${name} → simulado com sucesso`, options?.body ?? null);
    return { data: { ok: true, mocked: true } as unknown as T, error: null };
  }

  if (!PORTED.has(name)) {

    const { data, error } = await supabase.functions.invoke(name, options as never);
    return { data: (data ?? null) as T | null, error: error ? { message: error.message } : null };
  }

  try {
    const headers = new Headers();
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    if (token) headers.set("Authorization", `Bearer ${token}`);

    const body = options?.body;
    let payload: BodyInit | undefined;
    if (body instanceof FormData) {
      payload = body;
    } else if (body !== undefined) {
      headers.set("Content-Type", "application/json");
      payload = JSON.stringify(body);
    }

    const res = await fetch(`/api/fn/${name}`, { method: "POST", headers, body: payload });
    const text = await res.text();
    let parsed: unknown = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = text;
    }

    if (!res.ok) {
      const message =
        (parsed && typeof parsed === "object" && "error" in parsed
          ? String((parsed as { error: unknown }).error)
          : null) ?? `HTTP ${res.status}`;
      return { data: parsed as T | null, error: { message } };
    }
    return { data: parsed as T | null, error: null };
  } catch (err) {
    return { data: null, error: { message: err instanceof Error ? err.message : "network_error" } };
  }
}
