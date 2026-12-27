import { createClient } from "@supabase/supabase-js";
import { sendCallMeBot, diagnoseApiKey, callMeBotEnabled } from "../callmebot.server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type Action = "test" | "retry";

/**
 * Endpoint interno (admin) para:
 *  - `test`  : validar CALLMEBOT_PHONE/CALLMEBOT_API_KEY e disparar um alerta de teste;
 *  - `retry` : reprocessar alertas com status `error` cujo `retry_after` já venceu.
 *
 * Nunca recebe nem grava PII: as mensagens contêm apenas texto de diagnóstico.
 */
const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const respond = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    if (req.method !== "POST") return respond({ error: "method_not_allowed" }, 405);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return respond({ error: "unauthorized" }, 401);

    const url = process.env["SUPABASE_URL"]!;
    const anonKey = process.env["SUPABASE_ANON_KEY"]!;
    const serviceKey = process.env["SUPABASE_SERVICE_ROLE_KEY"]!;

    const authed = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } } });
    const { data: claims, error: claimsErr } = await authed.auth.getClaims(authHeader.replace("Bearer ", ""));
    if (claimsErr || !claims?.claims?.sub) return respond({ error: "unauthorized" }, 401);

    const admin = createClient(url, serviceKey);
    const { data: hasRole } = await admin.rpc("has_role", {
      _user_id: claims.claims.sub,
      _role: "admin",
    });
    if (!hasRole) return respond({ error: "forbidden" }, 403);

    const body = (await req.json().catch(() => ({}))) as { action?: Action; id?: string };
    const action: Action = body?.action === "retry" ? "retry" : "test";
    const targetId = typeof body?.id === "string" && body.id ? body.id : null;

    if (!callMeBotEnabled()) {
      return respond(
        { ok: false, action, reason: "disabled", detail: "CallMeBot desativado (CALLMEBOT_ENABLED)" },
        200,
      );
    }

    const phone = (process.env["CALLMEBOT_PHONE"] ?? "").trim().replace(/\D/g, "");
    const apikey = (process.env["CALLMEBOT_API_KEY"] ?? "").trim().replace(/\s+/g, "");
    const keyDiag = diagnoseApiKey(apikey);
    const secrets = {
      hasPhone: !!phone,
      hasKey: !!apikey,
      keyFormat: keyDiag.valid ? "ok" : keyDiag.problem,
      keyDetail: keyDiag.detail,
      keyLength: keyDiag.length,
    };

    if (!secrets.hasPhone || !secrets.hasKey) {
      return respond({ ok: false, action, secrets, reason: "missing_secrets" }, 200);
    }

    if (!keyDiag.valid) {
      console.error(
        `alert-selftest: CALLMEBOT_API_KEY inválida (${keyDiag.problem}) — ${keyDiag.detail} ` +
          `(tamanho=${keyDiag.length}, valor=${keyDiag.masked})`,
      );
      return respond({ ok: false, action, secrets, reason: "invalid_apikey_format" }, 200);
    }

    if (action === "test") {
      const wa = await sendCallMeBot(
        `🧪 Teste de alerta administrativo — ${new Date().toLocaleString("pt-BR")}`,
        "alert-selftest",
      );
      await admin.from("admin_alert_log").insert({
        alert_type: "selftest",
        service: "Diagnóstico do canal",
        symptom: wa.ok ? "Teste entregue" : `Falha: ${wa.reason ?? "desconhecida"}`,
        locality: null,
        channel: "whatsapp",
        status: wa.ok ? "sent" : "error",
        attempts: wa.attempts,
        error_reason: wa.ok ? null : `${wa.reason ?? "unknown"} (http ${wa.status})`,
        last_attempt_at: new Date().toISOString(),
        retry_after: wa.ok ? null : new Date(Date.now() + 10 * 60_000).toISOString(),
      });
      return respond({ ok: wa.ok, action, secrets, whatsapp: { status: wa.status, attempts: wa.attempts, reason: wa.reason } });
    }

    // retry: reenvia alertas com erro já elegíveis (lote, ou um alerta específico).
    const nowIso = new Date().toISOString();
    let query = admin
      .from("admin_alert_log")
      .select("id, alert_type, service, symptom, locality, attempts, retry_after")
      .eq("status", "error")
      .lte("retry_after", nowIso)
      .order("created_at", { ascending: true })
      .limit(10);
    if (targetId) query = query.eq("id", targetId).limit(1);
    const { data: pending } = await query;

    if (targetId && !pending?.length) {
      // Pode não existir, já ter sido entregue, ou ainda estar no período de espera.
      const { data: row } = await admin
        .from("admin_alert_log")
        .select("status, retry_after")
        .eq("id", targetId)
        .maybeSingle();
      const reason = !row
        ? "not_found"
        : row.status !== "error"
          ? "not_in_error"
          : "retry_after_not_due";
      return respond({ ok: false, action, secrets, reason, retryAfter: row?.retry_after ?? null, processed: 0 });
    }

    let recovered = 0;
    let deduped = 0;
    const seen = new Set<string>();
    const fingerprint = (r: { alert_type: string; service: string | null; symptom: string | null; locality: string | null }) =>
      [r.alert_type, r.service ?? "", r.symptom ?? "", r.locality ?? ""].join("|").toLowerCase();

    // Idempotência: um mesmo lead já entregue (ou repetido na fila) não gera novo alerta.
    const since = new Date(Date.now() - 15 * 60_000).toISOString();
    const { data: recentSent } = await admin
      .from("admin_alert_log")
      .select("alert_type, service, symptom, locality")
      .eq("status", "sent")
      .gte("last_attempt_at", since);
    for (const r of recentSent ?? []) seen.add(fingerprint(r));

    for (const row of pending ?? []) {
      const fp = fingerprint(row);
      if (seen.has(fp)) {
        deduped += 1;
        await admin
          .from("admin_alert_log")
          .update({
            status: "sent",
            error_reason: "deduplicado: alerta equivalente já entregue",
            last_attempt_at: new Date().toISOString(),
            retry_after: null,
          })
          .eq("id", row.id);
        continue;
      }
      seen.add(fp);
      const msg = [
        "🔁 *Reenvio de alerta*",
        `🔖 ${row.alert_type}`,
        row.service ? `🛠️ ${row.service}` : "",
        row.symptom ? `📝 ${row.symptom}` : "",
        row.locality ? `📍 ${row.locality}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      const wa = await sendCallMeBot(msg, "alert-retry");
      if (wa.ok) recovered += 1;
      await admin
        .from("admin_alert_log")
        .update({
          status: wa.ok ? "sent" : "error",
          attempts: (row.attempts ?? 0) + wa.attempts,
          error_reason: wa.ok ? null : `${wa.reason ?? "unknown"} (http ${wa.status})`,
          last_attempt_at: new Date().toISOString(),
          // Credenciais inválidas não se resolvem no tempo: só falha transitória reagenda.
          retry_after:
            wa.ok || ["invalid_apikey", "invalid_apikey_format", "missing_secrets"].includes(wa.reason ?? "")
              ? null
              : new Date(Date.now() + 30 * 60_000).toISOString(),
        })
        .eq("id", row.id);
    }

    return respond({ ok: true, action, secrets, processed: pending?.length ?? 0, recovered, deduped });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("alert-selftest error", msg);
    return respond({ ok: false, error: msg }, 500);
  }
};

export default handler;
