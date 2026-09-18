import { createClient } from "@supabase/supabase-js";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type Action = "list" | "create" | "toggle" | "assign";

/**
 * Endpoint interno (somente admin) para gerenciar contas de atendentes:
 * criar acesso, ativar/desativar e atribuir ordens de serviço.
 * O painel admin nunca é exposto ao atendente — ele só recebe /atendente.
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
    const { data: hasRole } = await admin.rpc("has_role", { _user_id: claims.claims.sub, _role: "admin" });
    if (!hasRole) return respond({ error: "forbidden" }, 403);

    const body = (await req.json().catch(() => ({}))) as {
      action?: Action;
      email?: string;
      password?: string;
      nome?: string;
      whatsapp?: string;
      userId?: string;
      ativo?: boolean;
      orderId?: string;
    };
    const action: Action = (body.action ?? "list") as Action;

    if (action === "list") {
      const { data, error } = await admin
        .from("staff_profiles")
        .select("user_id, nome, whatsapp, ativo, created_at")
        .order("created_at", { ascending: false });
      if (error) return respond({ error: error.message }, 400);
      return respond({ staff: data ?? [] });
    }

    if (action === "create") {
      const email = (body.email ?? "").trim().toLowerCase();
      const password = body.password ?? "";
      const nome = (body.nome ?? "").trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return respond({ error: "email_invalido" }, 400);
      if (password.length < 8) return respond({ error: "senha_curta" }, 400);
      if (nome.length < 2) return respond({ error: "nome_invalido" }, 400);

      const { data: created, error: createErr } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { nome, tipo: "atendente" },
      });
      if (createErr || !created.user) return respond({ error: createErr?.message ?? "create_failed" }, 400);

      const userId = created.user.id;
      const { error: profileErr } = await admin
        .from("staff_profiles")
        .insert({ user_id: userId, nome, whatsapp: (body.whatsapp ?? "").replace(/\D/g, "") || null });
      if (profileErr) return respond({ error: profileErr.message }, 400);

      const { error: roleErr } = await admin
        .from("user_roles")
        .insert({ user_id: userId, role: "atendente" });
      if (roleErr) return respond({ error: roleErr.message }, 400);

      return respond({ ok: true, userId });
    }

    if (action === "toggle") {
      if (!body.userId) return respond({ error: "user_id_obrigatorio" }, 400);
      const { error } = await admin
        .from("staff_profiles")
        .update({ ativo: !!body.ativo })
        .eq("user_id", body.userId);
      if (error) return respond({ error: error.message }, 400);
      return respond({ ok: true });
    }

    if (action === "assign") {
      if (!body.orderId) return respond({ error: "order_id_obrigatorio" }, 400);
      const { error } = await admin
        .from("service_orders")
        .update({ assigned_to: body.userId ?? null })
        .eq("id", body.orderId);
      if (error) return respond({ error: error.message }, 400);
      return respond({ ok: true });
    }

    return respond({ error: "acao_desconhecida" }, 400);
  } catch (err) {
    return respond({ error: err instanceof Error ? err.message : "unexpected_error" }, 500);
  }
};

export default handler;
