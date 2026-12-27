import { externalFetch } from "../externalFetch.server";
import { sendCallMeBot, diagnoseApiKey, callMeBotEnabled } from "../callmebot.server";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface Payload {
  type:
    | "quiz"
    | "partner"
    | "partner_status"
    | "quiz_status"
    | "frontend_error"
    | "service_order"
    | "service_order_status";

  kind?: string;
  data?: Record<string, unknown>;
  record?: Record<string, unknown>;
  alertEmail?: boolean;
  alertWhatsApp?: boolean;
}

function buildMessage(p: Payload): string {
  const d = (p.data ?? {}) as Record<string, string>;
  if (p.type === "frontend_error") {
    const r = (p.record ?? {}) as Record<string, unknown>;
    return [
      "🚨 *Erro de frontend*",
      `🔖 ${r.type || "-"}  •  rel ${r.release || "-"}`,
      `📍 ${String(r.route || r.url || "-").slice(0, 120)}`,
      `👤 ${r.userEmail || r.userId || "anônimo"}`,
      `💬 ${String(r.message || "").slice(0, 200)}`,
    ].join("\n");
  }
  if (p.type === "quiz") {
    return [
      "🚨 *Nova solicitação no site*",
      `👤 ${d.nome || "-"}`,
      `📱 ${d.telefone || "-"}`,
      `🛠️ ${d.servico || "-"}`,
      `📍 ${d.bairro || ""} ${d.cidade || ""}`.trim(),
      `⏱️ ${d.urgencia || "-"}`,
      d.descricao ? `📝 ${String(d.descricao).slice(0, 180)}` : "",
    ].filter(Boolean).join("\n");
  }
  if (p.type === "partner_status") {
    const emoji = d.status === "approved" ? "✅" : d.status === "rejected" ? "❌" : "🔄";
    return [
      `${emoji} *Parceiro ${d.status}*`,
      `👤 ${d.nome || "-"}  (${d.telefone || "-"})`,
      `🧰 ${d.especialidade || "-"} — ${d.cidade || ""}/${d.uf || ""}`,
    ].join("\n");
  }
  if (p.type === "quiz_status") {
    return [
      `🔄 *Solicitação atualizada → ${d.status}*`,
      `👤 ${d.nome || "-"} (${d.telefone || "-"})`,
      `🛠️ ${d.servico || "-"} — ${d.bairro || ""} ${d.cidade || ""}`.trim(),
    ].join("\n");
  }
  if (p.type === "service_order") {
    return [
      "🧾 *Nova Ordem de Serviço*",
      `🔖 Protocolo ${d.protocol || "-"}`,
      `🛠️ ${d.servico || "-"} — ${d.modalidade || "-"}`,
      `📍 ${d.cidade || ""} ${d.bairro || ""}`.trim(),
      `⏱️ ${d.urgencia || "-"}`,
      `📎 Mídias: ${d.midias ?? 0}`,
      d.descricao ? `📝 ${String(d.descricao).slice(0, 180)}` : "",
    ].filter(Boolean).join("\n");
  }
  if (p.type === "service_order_status") {
    return [
      `🔄 *OS ${d.protocol || "-"} → ${d.status_label || d.status || "-"}*`,
      `🛠️ ${d.servico || "-"}`,
      d.anterior ? `⬅️ Antes: ${d.anterior}` : "",
    ].filter(Boolean).join("\n");
  }
  return [
    "🤝 *Novo cadastro de parceiro*",
    `👤 ${d.nome || "-"}`,
    `📱 ${d.telefone || "-"}`,
    `🧰 ${d.especialidade || "-"} (${d.experiencia || "-"})`,
    `📍 ${d.cidade || ""}/${d.uf || ""}`,
  ].join("\n");

}

// Envio de WhatsApp centralizado (retry/backoff + logs estruturados).
const sendWhats = (message: string) => sendCallMeBot(message, "notify-admin");

/**
 * Trilha de alertas sem PII: guardamos apenas serviço, sintoma resumido e
 * localidade — nunca telefone ou e-mail. Permite reprocessar envios com erro.
 */
type AlertMeta = { alert_type: string; service?: string; symptom?: string; locality?: string };

function alertMeta(p: Payload): AlertMeta {
  const d = (p.data ?? {}) as Record<string, string>;
  const r = (p.record ?? {}) as Record<string, unknown>;
  if (p.type === "frontend_error") {
    return {
      alert_type: p.type,
      service: String(r.type ?? "erro"),
      symptom: String(r.message ?? "").slice(0, 180),
      locality: String(r.route ?? r.url ?? "").slice(0, 120),
    };
  }
  return {
    alert_type: p.type,
    service: d.servico || d.especialidade || undefined,
    symptom: (d.descricao || d.status || "").slice(0, 180) || undefined,
    locality: [d.bairro, d.cidade, d.uf].filter(Boolean).join(" / ") || undefined,
  };
}

/**
 * Anti-spam: bloqueia alertas idênticos (mesmo tipo/serviço/sintoma/local)
 * dentro de uma janela curta, evitando rajadas por duplo clique ou retry do cliente.
 */
async function isDuplicate(meta: AlertMeta, windowMs = 60_000): Promise<boolean> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data } = await supabaseAdmin
      .from("admin_alert_log")
      .select("id")
      .eq("alert_type", meta.alert_type)
      .eq("service", meta.service ?? "")
      .eq("symptom", meta.symptom ?? "")
      .gte("created_at", new Date(Date.now() - windowMs).toISOString())
      .limit(1);
    return !!data?.length;
  } catch {
    return false;
  }
}

/** Falhas de credencial não se resolvem sozinhas — não agendamos retry automático. */
const CREDENTIAL_FAILURES = new Set(["missing_secrets", "invalid_apikey", "invalid_apikey_format"]);

export function retryAfterFor(
  wa: { ok: boolean; reason?: string },
  now = Date.now(),
): string | null {
  if (wa.ok) return null;
  if (CREDENTIAL_FAILURES.has(wa.reason ?? "")) return null;
  // Fallback seguro: falhas transitórias ficam elegíveis a reprocessamento em 10 min.
  return new Date(now + 10 * 60_000).toISOString();
}

async function logAlert(
  meta: AlertMeta,
  wa: { ok: boolean; attempts: number; reason?: string; status: number },
): Promise<string | null> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const failed = !wa.ok;
    const { data, error } = await supabaseAdmin
      .from("admin_alert_log")
      .insert({
        ...meta,
        channel: "whatsapp",
        status: failed ? "error" : "sent",
        attempts: wa.attempts,
        error_reason: failed ? `${wa.reason ?? "unknown"} (http ${wa.status})` : null,
        last_attempt_at: new Date().toISOString(),
        retry_after: retryAfterFor(wa),
      })
      .select("id")
      .single();
    if (error) {
      console.error("notify-admin: falha ao registrar alerta", error.message);
      return null;
    }
    return data?.id ?? null;
  } catch (e) {
    console.error("notify-admin: alert log indisponível", e instanceof Error ? e.message : String(e));
    return null;
  }
}




async function sendAlertEmail(subject: string, html: string): Promise<{ ok: boolean; info: string }> {
  const to = process.env['ADMIN_NOTIFICATION_EMAIL'];
  if (!to) return { ok: false, info: "ADMIN_NOTIFICATION_EMAIL not set" };
  // Best-effort: tenta usar a função send-transactional-email se existir.
  // Quando o domínio de e-mail ainda não estiver configurado, a chamada
  // falha silenciosamente e seguimos só com WhatsApp + log.
  try {
    const url = `${process.env['SUPABASE_URL']}/functions/v1/send-transactional-email`;
    const res = await externalFetch("email:frontend-error-alert", url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env['SUPABASE_SERVICE_ROLE_KEY'] ?? ""}`,
      },
      body: JSON.stringify({
        templateName: "frontend-error-alert",
        recipientEmail: to,
        idempotencyKey: `fe-alert-${Date.now()}`,
        templateData: { subject, html },
      }),
    });
    return { ok: res.ok, info: `transactional ${res.status}` };
  } catch (e) {
    return { ok: false, info: e instanceof Error ? e.message : String(e) };
  }
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  try {
    const payload = (await req.json()) as Payload;
    if (!payload?.type) {
      return new Response(JSON.stringify({ error: "invalid payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const message = buildMessage(payload);
    const meta = alertMeta(payload);
    if (await isDuplicate(meta)) {
      console.log("notify-admin: alerta duplicado ignorado", payload.type);
      return new Response(JSON.stringify({ success: true, deduplicated: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const shouldWhats =
      (payload.type !== "frontend_error" || payload.alertWhatsApp) && callMeBotEnabled();
    if (shouldWhats) {
      // Diagnóstico explícito de configuração antes do envio (sem expor a chave).
      const diag = diagnoseApiKey(process.env["CALLMEBOT_API_KEY"]);
      if (!diag.valid) {
        console.error(
          `notify-admin: CALLMEBOT_API_KEY em formato inválido → ${diag.problem} — ${diag.detail} ` +
            `(tamanho=${diag.length}, valor=${diag.masked}). ` +
            "Corrija o segredo CALLMEBOT_API_KEY; alertas de WhatsApp continuarão falhando até lá.",
        );
      }
    }
    const wa = shouldWhats
      ? await sendWhats(message)
      : { ok: true, status: 0, body: "skipped", attempts: 0 };
    let email: { ok: boolean; info: string } | null = null;
    if (payload.type === "frontend_error" && payload.alertEmail) {
      const r = (payload.record ?? {}) as Record<string, unknown>;
      const subject = `🚨 [MDS] ${r.type} em ${String(r.route || "/").slice(0, 80)}`;
      const html = `<pre style="font:12px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;">${
        message
      }\n\nstack:\n${String(r.stack || "(sem stack)").slice(0, 4000)}\n\nrecord:\n${
        JSON.stringify(r, null, 2).slice(0, 6000)
      }</pre>`;
      email = await sendAlertEmail(subject, html);
    }
    const alertId = shouldWhats ? await logAlert(meta, wa) : null;
    console.log(
      "notify-admin",
      payload.type,
      "wa.status=",
      wa.status,
      wa.ok ? "ok" : `falha:${wa.reason ?? "?"} (${wa.attempts} tentativa(s)) ${wa.body}`,
      "email=",
      email?.info ?? "-",
      "alert=",
      alertId ?? "-",
    );
    return new Response(
      JSON.stringify({ success: true, whatsapp: wa, email, alertId }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );

  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("notify-admin error", msg);
    return new Response(JSON.stringify({ success: false, error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

export default handler;
