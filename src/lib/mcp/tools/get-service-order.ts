import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requireAuth, supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_service_order",
  title: "Consultar OS por protocolo",
  description: "Retorna os detalhes de uma ordem de serviço a partir do número de protocolo.",
  inputSchema: {
    protocol: z.string().describe("Número do protocolo da OS."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ protocol }, ctx) => {
    const denied = requireAuth(ctx);
    if (denied) return denied;
    const value = protocol.trim();
    if (!value) throw new ToolError("Informe um protocolo válido.");
    const { data, error } = await supabaseForUser(ctx)
      .from("service_orders")
      .select("*")
      .eq("protocol", value)
      .maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data)
      return { content: [{ type: "text", text: `Nenhuma OS encontrada para ${value}.` }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { order: data },
    };
  },
});