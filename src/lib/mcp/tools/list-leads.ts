import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requireAuth, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_leads",
  title: "Listar leads",
  description:
    "Lista os leads recebidos pelo site (nome, telefone, origem, status), do mais recente para o mais antigo.",
  inputSchema: {
    limit: z.number().int().optional().describe("Quantidade máxima de leads (1 a 100, padrão 20)."),
    status: z.string().optional().describe("Filtra por status do lead (ex.: novo, contatado)."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit, status }, ctx) => {
    const denied = requireAuth(ctx);
    if (denied) return denied;
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    let query = supabaseForUser(ctx)
      .from("leads")
      .select("id,name,phone,best_time,source,message,page_url,status,created_at")
      .order("created_at", { ascending: false })
      .limit(take);
    if (status) query = query.eq("status", status);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { leads: data ?? [] },
    };
  },
});