import { externalFetch } from "./externalFetch.server";

/**
 * Cliente único do gateway de WhatsApp (CallMeBot) com:
 *  - saneamento dos secrets (espaços/quebras de linha quebram a apikey);
 *  - detecção de erro no corpo mesmo quando o gateway responde 2xx;
 *  - retry com backoff exponencial + jitter para falhas transitórias;
 *  - logs estruturados (JSON) sem vazar a apikey nem o texto da mensagem.
 */

export interface CallMeBotResult {
  ok: boolean;
  status: number;
  body: string;
  attempts: number;
  /** Motivo da falha final, quando houver. */
  reason?: "missing_secrets" | "invalid_apikey" | "gateway_error" | "network_error";
}

const MAX_ATTEMPTS = 3;
const BASE_DELAY_MS = 400;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Erros de credencial não devem ser repetidos — só falhas transitórias. */
const isRetryable = (status: number, body: string) => {
  if (/invalid format|apikey/i.test(body)) return false;
  return status === 0 || status === 429 || status >= 500;
};

const log = (event: string, fields: Record<string, unknown>) => {
  try {
    console.log(JSON.stringify({ scope: "callmebot", event, ...fields, at: new Date().toISOString() }));
  } catch {
    /* noop */
  }
};

export async function sendCallMeBot(message: string, context = "generic"): Promise<CallMeBotResult> {
  const phone = (process.env["CALLMEBOT_PHONE"] ?? "").trim().replace(/\D/g, "");
  const apikey = (process.env["CALLMEBOT_API_KEY"] ?? "").trim().replace(/\s+/g, "");

  if (!phone || !apikey) {
    log("skip", { context, reason: "missing_secrets", hasPhone: !!phone, hasKey: !!apikey });
    return { ok: false, status: 0, body: "CallMeBot secrets missing", attempts: 0, reason: "missing_secrets" };
  }

  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(
    message,
  )}&apikey=${encodeURIComponent(apikey)}`;

  let last: CallMeBotResult = { ok: false, status: 0, body: "not attempted", attempts: 0, reason: "network_error" };

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const started = Date.now();
    try {
      const res = await externalFetch("callmebot", url, { method: "GET" });
      const body = (await res.text()).slice(0, 300);
      const invalidKey = /invalid format|apikey/i.test(body);
      const ok = res.ok && !/ERROR/i.test(body) && !invalidKey;
      last = {
        ok,
        status: res.status,
        body,
        attempts: attempt,
        reason: ok ? undefined : invalidKey ? "invalid_apikey" : "gateway_error",
      };
      log(ok ? "sent" : "failed", {
        context,
        attempt,
        status: res.status,
        ms: Date.now() - started,
        reason: last.reason,
        bodyPreview: ok ? undefined : body.slice(0, 120),
      });
      if (ok || !isRetryable(res.status, body)) return last;
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      last = { ok: false, status: 0, body: msg.slice(0, 300), attempts: attempt, reason: "network_error" };
      log("error", { context, attempt, ms: Date.now() - started, message: msg.slice(0, 200) });
    }

    if (attempt < MAX_ATTEMPTS) {
      const delay = BASE_DELAY_MS * 2 ** (attempt - 1) + Math.floor(Math.random() * 200);
      await sleep(delay);
    }
  }

  log("exhausted", { context, attempts: last.attempts, reason: last.reason });
  return last;
}
