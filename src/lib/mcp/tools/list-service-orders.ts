import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requireAuth, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_service_orders",
  title: "Listar ordens de serviço",
  description: "Lista as ordens de serviço (OS) mais recentes com protocolo, cliente, rota e data.",
  inputSchema: {
    limit: z.number().int().optional().describe("Quantidade máxima (1 a 100, padrão 20)."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    const denied = requireAuth(ctx);
    if (denied) return denied;
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    const { data, error } = await supabaseForUser(ctx)
      .from("service_orders")
      .select("id,protocol,name,whatsapp,address,description,route,device,created_at")
      .order("created_at", { ascending: false })
      .limit(take);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { orders: data ?? [] },
    };
  },
});