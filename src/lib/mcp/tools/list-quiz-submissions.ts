import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { requireAuth, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_quiz_submissions",
  title: "Listar solicitações de orçamento",
  description:
    "Lista as solicitações enviadas pelo quiz/triagem do site (serviço, urgência, cidade, bairro e status).",
  inputSchema: {
    limit: z.number().int().optional().describe("Quantidade máxima (1 a 100, padrão 20)."),
    servico: z.string().optional().describe("Filtra pelo serviço solicitado."),
    cidade: z.string().optional().describe("Filtra pela cidade."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit, servico, cidade }, ctx) => {
    const denied = requireAuth(ctx);
    if (denied) return denied;
    const take = Math.min(Math.max(limit ?? 20, 1), 100);
    let query = supabaseForUser(ctx)
      .from("quiz_submissions")
      .select("id,nome,telefone,servico,urgencia,descricao,cidade,bairro,status,created_at")
      .order("created_at", { ascending: false })
      .limit(take);
    if (servico) query = query.eq("servico", servico);
    if (cidade) query = query.eq("cidade", cidade);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { submissions: data ?? [] },
    };
  },
});