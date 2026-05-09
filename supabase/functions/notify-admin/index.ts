import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.95.0/cors";

interface Payload {
  type: "quiz" | "partner" | "partner_status" | "quiz_status";
  data: Record<string, unknown>;
}

function buildMessage(p: Payload): string {
  const d = p.data as Record<string, string>;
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
  const phone = Deno.env.get("CALLMEBOT_PHONE");
  const apikey = Deno.env.get("CALLMEBOT_API_KEY");
  if (!phone || !apikey) {
    return { ok: false, status: 0, body: "CallMeBot secrets missing" };
  }
  const cleanPhone = phone.replace(/\D/g, "");
  const url = `https://api.callmebot.com/whatsapp.php?phone=${cleanPhone}&text=${encodeURIComponent(message)}&apikey=${apikey}`;
  const res = await fetch(url, { method: "GET" });
  const body = await res.text();
  return { ok: res.ok, status: res.status, body: body.slice(0, 300) };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  try {
    const payload = (await req.json()) as Payload;
    if (!payload?.type || !payload?.data) {
      return new Response(JSON.stringify({ error: "invalid payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const message = buildMessage(payload);
    const wa = await sendCallMeBot(message);
    console.log("notify-admin", payload.type, "wa.status=", wa.status, wa.body);
    return new Response(
      JSON.stringify({ success: true, whatsapp: wa }),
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
});