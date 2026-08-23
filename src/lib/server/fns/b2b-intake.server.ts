import { createClient } from '@supabase/supabase-js';
import { z } from "zod";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const BodySchema = z.object({
  nome: z.string().trim().min(2).max(160),
  organizacao: z.string().trim().min(2).max(200),
  cnpj: z.string().trim().regex(/^\d{14}$/),
  email: z.string().trim().email().max(200),
  telefone: z.string().trim().min(10).max(20),
  mensagem: z.string().trim().max(800).optional().nullable(),
  segmento: z.enum(["condominio", "imobiliaria", "empresa", "alto_padrao", "outro"]).default("condominio"),
  cidade: z.string().trim().max(120).optional().nullable(),
  origem: z.string().trim().max(120).default("facilities_hub"),
});

function generateProtocol(): string {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rnd = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MDS-${ymd}-${rnd}`;
}

function buildWaUrl(waNumber: string, p: { protocol: string; segmento: string; nome: string; organizacao: string; cnpj: string; cidade?: string | null; mensagem?: string | null }) {
  const lines = [
    `[B2B • ${p.segmento}] Protocolo ${p.protocol}`,
    `${p.nome} — ${p.organizacao} (CNPJ ${p.cnpj})`,
    p.cidade ? `Cidade: ${p.cidade}` : null,
    p.mensagem ? `Escopo: ${p.mensagem}` : null,
    "Aceito os Termos e a LGPD e autorizo o contato.",
  ].filter(Boolean) as string[];
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const SUPABASE_URL = process.env['SUPABASE_URL']!;
  const SERVICE_ROLE = process.env['SUPABASE_SERVICE_ROLE_KEY']!;
  const WA_NUMBER = process.env['VITE_WHATSAPP_B2B'] || "5541997452053";

  try {
    const json = await req.json();
    const parsed = BodySchema.safeParse(json);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "validation", details: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    const data = parsed.data;
    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    let protocol = generateProtocol();
    // Retry up to 3x on unique conflict
    let inserted = null as null | { id: string };
    let lastErr: unknown = null;
    for (let i = 0; i < 3; i++) {
      const { data: row, error } = await supabase
        .from("b2b_leads")
        .insert({
          protocol,
          segmento: data.segmento,
          nome: data.nome,
          organizacao: `${data.organizacao} (CNPJ ${data.cnpj})`,
          email: data.email,
          telefone: data.telefone,
          mensagem: data.mensagem || null,
          cidade: data.cidade || null,
          origem: data.origem,
          lgpd_consent: true,
          lgpd_consent_at: new Date().toISOString(),
          user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
          status: "novo",
        })
        .select("id")
        .single();
      if (!error) {
        inserted = row as { id: string };
        break;
      }
      lastErr = error;
      const msg = String(error.message || "");
      if (msg.includes("b2b_leads_protocol_uidx") || msg.toLowerCase().includes("duplicate")) {
        protocol = generateProtocol();
        continue;
      }
      break;
    }

    if (!inserted) {
      console.error("b2b-intake insert failed", lastErr);
      return new Response(JSON.stringify({ error: "insert_failed" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const waUrl = buildWaUrl(WA_NUMBER, {
      protocol,
      segmento: data.segmento,
      nome: data.nome,
      organizacao: data.organizacao,
      cnpj: data.cnpj,
      cidade: data.cidade,
      mensagem: data.mensagem,
    });

    // Fire-and-forget admin notification (does not block response)
    try {
      supabase.functions
        .invoke("notify-b2b-lead", {
          body: {
            protocol,
            segmento: data.segmento,
            nome: data.nome,
            email: data.email,
            telefone: data.telefone,
            organizacao: `${data.organizacao} (CNPJ ${data.cnpj})`,
            cidade: data.cidade ?? null,
            mensagem: data.mensagem ?? null,
            origem: data.origem,
          },
        })
        .catch(() => undefined);
    } catch (_) {
      /* noop */
    }

    return new Response(
      JSON.stringify({ ok: true, protocol, waUrl, id: inserted.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    console.error("b2b-intake error", err);
    return new Response(JSON.stringify({ error: "server_error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};

export default handler;
