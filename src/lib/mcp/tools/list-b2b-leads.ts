import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requireAuth, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_b2b_leads",
  title: "Listar leads B2B",
  description:
    "Lista solicitações B2B (condomínios, imobiliárias, empresas) com segmento, organização, cidade e status.",
  inputSchema: {
    limit: z.number().int().optional().describe("Quantidade máxima (1 a 100, padrão 20)."),
    segmento: z.string().optional().describe("Filtra pelo segmento (ex.: condominio, imobiliaria)."),
    status: z.string().optional().describe("Filtra pelo status do lead."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit, segmento, status }, ctx) => {
    const denied = requireAuth(ctx);
    if (denied) return denied;
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    let query = supabaseForUser(ctx)
      .from("b2b_leads")
      .select(
        "id,protocol,segmento,nome,cargo,organizacao,email,telefone,cidade,unidades,urgencia,status,created_at",
      )
      .order("created_at", { ascending: false })
      .limit(take);
    if (segmento) query = query.eq("segmento", segmento);
    if (status) query = query.eq("status", status);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { leads: data ?? [] },
    };
  },
});