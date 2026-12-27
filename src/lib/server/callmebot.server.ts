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
  reason?:
    | "disabled"
    | "missing_secrets"
    | "invalid_apikey_format"
    | "invalid_apikey"
    | "gateway_error"
    | "network_error"
    | "timeout";
}

const MAX_ATTEMPTS = 3;
const BASE_DELAY_MS = 400;
/** O gateway costuma responder em <3s; acima disso tratamos como falha transitória. */
const REQUEST_TIMEOUT_MS = 15_000;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface ApiKeyDiagnosis {
  valid: boolean;
  /** Diagnóstico legível, sem nunca expor a chave. */
  problem?: "empty" | "too_short" | "too_long" | "invalid_chars" | "looks_like_placeholder";
  detail: string;
  /** Metadados seguros para log (comprimento e máscara). */
  length: number;
  masked: string;
}

/**
 * Valida o formato da CALLMEBOT_API_KEY antes de gastar tentativas de rede.
 * A chave do CallMeBot é numérica (normalmente 6–10 dígitos); qualquer coisa
 * com espaços, aspas, URL ou texto colado é erro de configuração.
 */
export function diagnoseApiKey(raw: string | undefined | null): ApiKeyDiagnosis {
  const key = (raw ?? "").trim().replace(/\s+/g, "");
  const masked = key ? `${key.slice(0, 2)}***${key.slice(-2)}` : "(vazio)";
  const base = { length: key.length, masked };
  if (!key) return { valid: false, problem: "empty", detail: "CALLMEBOT_API_KEY não configurada", ...base };
  if (/^(sua|your|xxx|test|changeme|apikey)/i.test(key))
    return { valid: false, problem: "looks_like_placeholder", detail: "valor parece um placeholder, não a chave real", ...base };
  if (!/^[0-9]+$/.test(key))
    return {
      valid: false,
      problem: "invalid_chars",
      detail: "a chave do CallMeBot deve conter apenas dígitos (sem aspas, espaços, 'apikey=' ou URL)",
      ...base,
    };
  if (key.length < 5) return { valid: false, problem: "too_short", detail: "chave curta demais (esperado 5–12 dígitos)", ...base };
  if (key.length > 12) return { valid: false, problem: "too_long", detail: "chave longa demais (esperado 5–12 dígitos)", ...base };
  return { valid: true, detail: "formato válido", ...base };
}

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

/** Backoff configurável (testes usam valores curtos). */
const backoffBase = () => Number(process.env["CALLMEBOT_BACKOFF_BASE_MS"] ?? BASE_DELAY_MS);
const timeoutMs = () => Number(process.env["CALLMEBOT_TIMEOUT_MS"] ?? REQUEST_TIMEOUT_MS);

/**
 * Interruptor geral do canal de WhatsApp. Desligado por padrão: nenhuma
 * mensagem sai do servidor enquanto CALLMEBOT_ENABLED não for "true".
 */
export function callMeBotEnabled(): boolean {
  const flag = String(process.env["CALLMEBOT_ENABLED"] ?? "").trim().toLowerCase();
  return flag === "true" || flag === "1" || flag === "yes";
}

export async function sendCallMeBot(message: string, context = "generic"): Promise<CallMeBotResult> {
  if (!callMeBotEnabled()) {
    log("skip", { context, reason: "disabled" });
    return {
      ok: false,
      status: 0,
      body: "CallMeBot desativado (CALLMEBOT_ENABLED)",
      attempts: 0,
      reason: "disabled",
    };
  }

  const rawPhone = (process.env["CALLMEBOT_PHONE"] ?? "").trim().replace(/\D/g, "");
  // O gateway exige DDI: número brasileiro salvo só com DDD (10–11 dígitos) ganha o 55.
  const phone = rawPhone.length === 10 || rawPhone.length === 11 ? `55${rawPhone}` : rawPhone;
  const apikey = (process.env["CALLMEBOT_API_KEY"] ?? "").trim().replace(/\s+/g, "");

  if (!phone || !apikey) {
    log("skip", { context, reason: "missing_secrets", hasPhone: !!phone, hasKey: !!apikey });
    return { ok: false, status: 0, body: "CallMeBot secrets missing", attempts: 0, reason: "missing_secrets" };
  }

  // Diagnóstico de formato: evita 3 tentativas inúteis quando a chave está errada.
  const diag = diagnoseApiKey(apikey);
  if (!diag.valid) {
    log("invalid_apikey_format", {
      context,
      problem: diag.problem,
      detail: diag.detail,
      keyLength: diag.length,
      keyMasked: diag.masked,
      hint: "Atualize CALLMEBOT_API_KEY com a chave numérica enviada pelo CallMeBot no WhatsApp.",
    });
    return {
      ok: false,
      status: 0,
      body: `CALLMEBOT_API_KEY inválida: ${diag.detail}`,
      attempts: 0,
      reason: "invalid_apikey_format",
    };
  }

  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(
    message,
  )}&apikey=${encodeURIComponent(apikey)}`;

  let last: CallMeBotResult = { ok: false, status: 0, body: "not attempted", attempts: 0, reason: "network_error" };

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const started = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs());
    try {
      const res = await externalFetch("callmebot", url, { method: "GET", signal: controller.signal });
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
      if (ok || !isRetryable(res.status, body)) {
        clearTimeout(timer);
        return last;
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      const aborted = controller.signal.aborted || /abort/i.test(msg);
      last = {
        ok: false,
        status: 0,
        body: (aborted ? `timeout após ${timeoutMs()}ms` : msg).slice(0, 300),
        attempts: attempt,
        reason: aborted ? "timeout" : "network_error",
      };
      log(aborted ? "timeout" : "error", {
        context,
        attempt,
        ms: Date.now() - started,
        message: msg.slice(0, 200),
      });
    } finally {
      clearTimeout(timer);
    }

    if (attempt < MAX_ATTEMPTS) {
      const delay = backoffBase() * 2 ** (attempt - 1) + Math.floor(Math.random() * 200);
      await sleep(delay);
    }
  }

  log("exhausted", { context, attempts: last.attempts, reason: last.reason });
  return last;
}
