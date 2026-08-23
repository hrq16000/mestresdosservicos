/**
 * Guarda de rede para APIs de terceiros.
 *
 * Em ambiente local/offline (`LOCAL_OFFLINE=true`, `OFFLINE_MODE=true` ou
 * `NODE_ENV !== "production"` sem credenciais reais), nenhuma chamada externa
 * é feita: registramos um console.log e devolvemos uma resposta simulada de
 * sucesso. Isso evita que o app trave sem internet.
 */
export function isOfflineMode(): boolean {
  const flag = (process.env['LOCAL_OFFLINE'] ?? process.env['OFFLINE_MODE'] ?? "").toLowerCase();
  if (flag === "true" || flag === "1") return true;
  if (flag === "false" || flag === "0") return false;
  const url = process.env['SUPABASE_URL'] ?? "";
  return url.includes("127.0.0.1") || url.includes("localhost");
}

/** Resposta simulada usada quando estamos offline. */
export function mockedResponse(label: string, extra: Record<string, unknown> = {}): Response {
  return new Response(
    JSON.stringify({ ok: true, mocked: true, label, ...extra }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

/**
 * `fetch` com bypass local. Use para qualquer chamada a serviço externo
 * (CallMeBot, Resend/e-mails, PageSpeed, IndexNow, Slack, PagerDuty...).
 */
export async function externalFetch(
  label: string,
  input: string | URL,
  init?: RequestInit,
): Promise<Response> {
  if (isOfflineMode()) {
    console.log(`[offline-mock] ${label} → simulado com sucesso (${String(input).slice(0, 80)})`);
    return mockedResponse(label);
  }
  return fetch(input, init);
}
