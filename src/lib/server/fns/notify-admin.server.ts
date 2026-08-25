import { externalFetch } from "../externalFetch.server";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface Payload {
  type: "quiz" | "partner" | "partner_status" | "quiz_status" | "frontend_error";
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
  return [
    "🤝 *Novo cadastro de parceiro*",
    `👤 ${d.nome || "-"}`,
    `📱 ${d.telefone || "-"}`,
    `🧰 ${d.especialidade || "-"} (${d.experiencia || "-"})`,
    `📍 ${d.cidade || ""}/${d.uf || ""}`,
  ].join("\n");
}

async function sendCallMeBot(message: string): Promise<{ ok: boolean; status: number; body: string }> {
  // Secrets colados no painel podem vir com espaços/quebras de linha — o
  // CallMeBot rejeita com "apikey can not be empty or it has an invalid format".
  const phone = (process.env['CALLMEBOT_PHONE'] ?? "").trim();
  const apikey = (process.env['CALLMEBOT_API_KEY'] ?? "").trim().replace(/\s+/g, "");
  if (!phone || !apikey) {
    return { ok: false, status: 0, body: "CallMeBot secrets missing" };
  }
  const cleanPhone = phone.replace(/\D/g, "");
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(cleanPhone)}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(apikey)}`;
  const res = await externalFetch("callmebot", url, { method: "GET" });
  const body = await res.text();
  // O CallMeBot devolve 2xx mesmo em erro; detectamos pelo corpo.
  const ok = res.ok && !/ERROR|invalid format|APIKey/i.test(body);
  return { ok, status: res.status, body: body.slice(0, 300) };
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
    const shouldWhats = payload.type !== "frontend_error" || payload.alertWhatsApp;
    const wa = shouldWhats
      ? await sendCallMeBot(message)
      : { ok: true, status: 0, body: "skipped" };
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
    console.log("notify-admin", payload.type, "wa.status=", wa.status, wa.body, "email=", email?.info ?? "-");
    return new Response(
      JSON.stringify({ success: true, whatsapp: wa, email }),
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
