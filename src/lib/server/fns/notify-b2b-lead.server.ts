import { externalFetch } from "../externalFetch.server";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface Payload {
  protocol: string;
  segmento: string;
  nome: string;
  email: string;
  telefone: string;
  organizacao?: string | null;
  cidade?: string | null;
  unidades?: number | null;
  urgencia?: string | null;
  sla_label?: string | null;
  escopos?: string[];
  mensagem?: string | null;
  has_preventive_contract?: boolean | null;
  origem?: string | null;
}

const SEGMENT_LABEL: Record<string, string> = {
  condominio: "Condomínio",
  imobiliaria: "Imobiliária",
  empresa: "Empresa/Clínica",
  alto_padrao: "Alto padrão",
  outro: "Outro",
};

function buildWhatsAppMessage(p: Payload): string {
  const lines = [
    `🏢 *Novo chamado B2B — ${p.protocol}*`,
    `Segmento: ${SEGMENT_LABEL[p.segmento] ?? p.segmento}`,
    p.organizacao ? `Organização: ${p.organizacao}` : null,
    `Contato: ${p.nome} · ${p.telefone}`,
    `E-mail: ${p.email}`,
    p.cidade ? `Cidade: ${p.cidade}` : null,
    p.unidades ? `Unidades: ${p.unidades}` : null,
    p.urgencia ? `Urgência: ${p.urgencia}${p.sla_label ? ` (${p.sla_label})` : ""}` : null,
    p.escopos && p.escopos.length ? `Escopo: ${p.escopos.join(", ")}` : null,
    p.has_preventive_contract === false ? "⚠️ Sem contrato preventivo (sugerir garantia 1/3/5 anos)" : null,
    p.mensagem ? `\n📝 ${String(p.mensagem).slice(0, 600)}` : null,
    `\n🕒 ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}`,
  ].filter(Boolean);
  return lines.join("\n");
}

function buildEmailHtml(p: Payload): string {
  const row = (k: string, v: string | number | null | undefined) =>
    v !== null && v !== undefined && v !== ""
      ? `<tr><td style="padding:6px 10px;color:#666;font-size:13px">${k}</td><td style="padding:6px 10px;font-size:14px;color:#111"><b>${v}</b></td></tr>`
      : "";
  return `
  <div style="font-family:Arial,sans-serif;background:#f6f7f9;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:24px;border:1px solid #eee">
      <h2 style="margin:0 0 4px;color:#0f3460">Novo chamado B2B</h2>
      <p style="margin:0 0 16px;color:#555">Protocolo <b>${p.protocol}</b></p>
      <table style="width:100%;border-collapse:collapse">
        ${row("Segmento", SEGMENT_LABEL[p.segmento] ?? p.segmento)}
        ${row("Organização", p.organizacao ?? "")}
        ${row("Contato", `${p.nome} — ${p.telefone}`)}
        ${row("E-mail", p.email)}
        ${row("Cidade", p.cidade ?? "")}
        ${row("Unidades", p.unidades ?? "")}
        ${row("Urgência", `${p.urgencia ?? ""}${p.sla_label ? " — " + p.sla_label : ""}`)}
        ${row("Escopo", (p.escopos ?? []).join(", "))}
        ${row("Contrato preventivo", p.has_preventive_contract === null || p.has_preventive_contract === undefined ? "" : p.has_preventive_contract ? "Sim" : "Não — sugerir garantia 1/3/5 anos")}
      </table>
      ${p.mensagem ? `<div style="margin-top:16px;padding:12px;background:#f9fafb;border-radius:8px;font-size:14px;color:#222;white-space:pre-wrap">${p.mensagem}</div>` : ""}
      <p style="margin:18px 0 0;font-size:12px;color:#888">Mestre dos Serviços — recebido em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}.</p>
    </div>
  </div>`;
}

async function sendCallMeBot(message: string) {
  // Secrets colados no painel podem vir com espaços/quebras de linha — o
  // CallMeBot rejeita com "apikey can not be empty or it has an invalid format".
  const phone = (process.env['CALLMEBOT_PHONE'] ?? "").trim();
  const apikey = (process.env['CALLMEBOT_API_KEY'] ?? "").trim().replace(/\s+/g, "");
  if (!phone || !apikey) return { ok: false, status: 0, body: "callmebot secrets missing" };
  const cleanPhone = phone.replace(/\D/g, "");
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(cleanPhone)}&text=${encodeURIComponent(message)}&apikey=${encodeURIComponent(apikey)}`;
  const res = await externalFetch("callmebot", url, { method: "GET" });
  const body = await res.text();
  // O CallMeBot devolve 2xx mesmo em erro; detectamos pelo corpo.
  const ok = res.ok && !/ERROR|invalid format|APIKey/i.test(body);
  return { ok, status: res.status, body: body.slice(0, 300) };
}


async function sendAdminEmail(p: Payload) {
  const to = process.env['ADMIN_NOTIFICATION_EMAIL'];
  const apiKey = process.env['LOVABLE_API_KEY'];
  if (!to || !apiKey) return { ok: false, status: 0, body: "email config missing" };
  // Tenta usar Lovable Emails se disponível (send-transactional-email).
  // Como o domínio pode não estar configurado ainda, fazemos best-effort e
  // retornamos status sem quebrar o fluxo.
  try {
    const supabaseUrl = process.env['SUPABASE_URL'];
    if (!supabaseUrl) return { ok: false, status: 0, body: "no supabase url" };
    const res = await externalFetch("email:b2b-lead-admin", `${supabaseUrl}/functions/v1/send-transactional-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env['SUPABASE_SERVICE_ROLE_KEY'] ?? ""}`,
      },
      body: JSON.stringify({
        templateName: "b2b-lead-admin",
        recipientEmail: to,
        idempotencyKey: `b2b-lead-${p.protocol}`,
        subject: `Novo chamado B2B ${p.protocol} — ${SEGMENT_LABEL[p.segmento] ?? p.segmento}`,
        htmlOverride: buildEmailHtml(p),
      }),
    });
    const body = await res.text();
    return { ok: res.ok, status: res.status, body: body.slice(0, 300) };
  } catch (e) {
    return { ok: false, status: 0, body: e instanceof Error ? e.message : String(e) };
  }
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const payload = (await req.json()) as Payload;
    if (!payload?.protocol || !payload?.email) {
      return new Response(JSON.stringify({ error: "invalid payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const message = buildWhatsAppMessage(payload);
    const [wa, mail] = await Promise.allSettled([sendCallMeBot(message), sendAdminEmail(payload)]);
    console.log("notify-b2b-lead", payload.protocol, {
      wa: wa.status === "fulfilled" ? wa.value : wa.reason,
      mail: mail.status === "fulfilled" ? mail.value : mail.reason,
    });
    return new Response(
      JSON.stringify({
        success: true,
        whatsapp: wa.status === "fulfilled" ? wa.value : { ok: false },
        email: mail.status === "fulfilled" ? mail.value : { ok: false },
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("notify-b2b-lead error", msg);
    return new Response(JSON.stringify({ success: false, error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

export default handler;
