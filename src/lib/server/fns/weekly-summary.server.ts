import { createClient } from "@supabase/supabase-js";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import {
  aggregateWeeklyGroups,
  normalizeWeeklyUrgencyLabel,
  type WeeklyRequestGroup,
  type WeeklySummaryResponse,
} from "@/lib/weeklySummary";

const aiSummarySchema = z.object({
  overview: z.string().trim().min(1).max(1200),
  priorities: z.array(z.string().trim().min(1).max(300)).min(1).max(3),
}).strict();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

async function generateAiSummary(totals: ReturnType<typeof aggregateWeeklyGroups>, groups: WeeklyRequestGroup[]) {
  const stream = await streamResponse({
    model: "openai/gpt-6.1-sol",
    reasoning: { effort: "low" },
    input: [
      {
        role: "developer",
        content:
          "Você resume a operação de uma empresa de serviços. Escreva em português do Brasil, com linguagem objetiva e profissional. Use somente os dados agregados fornecidos; não invente fatos, valores, causas ou dados de clientes. Não use a palavra 'orçamento'; prefira 'estimativa de valor'. Retorne JSON no schema solicitado: overview com 2 ou 3 frases e priorities com 2 ou 3 ações operacionais curtas.",
      },
      {
        role: "user",
        content: `Gere o resumo semanal das novas solicitações. Os dados não contêm nomes, telefones, endereços ou descrições. Totais por dimensão: ${JSON.stringify({
          total: totals.total,
          categorias: totals.categories,
          urgencias: totals.urgencies,
          cidades: totals.cities,
        })}. Combinações mais frequentes: ${JSON.stringify(groups.slice(0, 20).map((group) => ({ ...group, urgencia: normalizeWeeklyUrgencyLabel(group.urgencia) })))}.`,
      },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "weekly_requests_summary",
        strict: true,
        schema: {
          type: "object",
          additionalProperties: false,
          required: ["overview", "priorities"],
          properties: {
            overview: { type: "string" },
            priorities: {
              type: "array",
              items: { type: "string" },
              minItems: 1,
              maxItems: 3,
            },
          },
        },
      },
    },
  });

  let output = "";
  let completed = false;
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") output += event.delta;
    if (event.type === "response.completed") completed = true;
    if (event.type === "response.incomplete") {
      throw new Error("Resumo da IA não foi concluído");
    }
  }
  if (!completed) throw new Error("Resumo da IA não foi concluído");
  return aiSummarySchema.parse(JSON.parse(output));
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization") ?? "";
    if (!authHeader.startsWith("Bearer ")) return json({ error: "unauthorized" }, 401);

    const supabaseUrl = process.env["SUPABASE_URL"];
    const supabaseKey = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
    if (!supabaseUrl || !supabaseKey) return json({ error: "service_unavailable" }, 503);

    const userClient = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser();
    if (userError || !userData.user) return json({ error: "unauthorized" }, 401);

    const { data: isAdmin, error: roleError } = await userClient.rpc("has_role", {
      _user_id: userData.user.id,
      _role: "admin",
    });
    if (roleError) {
      console.error("weekly-summary: falha ao verificar permissão", roleError.message);
      return json({ error: "permission_check_failed" }, 500);
    }
    if (!isAdmin) return json({ error: "forbidden" }, 403);

    const { data, error } = await userClient
      .from("quiz_submissions_current_week_summary")
      .select("week_start,categoria,urgencia,cidade,total")
      .order("total", { ascending: false })
      .limit(1000);
    if (error) {
      console.error("weekly-summary: falha ao carregar agregados", error.message);
      return json({ error: "summary_data_unavailable" }, 500);
    }

    const groups = (data ?? []) as WeeklyRequestGroup[];
    const totals = aggregateWeeklyGroups(groups);
    if (totals.total === 0) {
      return json({
        weekStart: null,
        ...totals,
        overview: "Não há novas solicitações registradas nesta semana.",
        priorities: [],
        generatedAt: new Date().toISOString(),
      } satisfies WeeklySummaryResponse);
    }

    const ai = await generateAiSummary(totals, groups);
    const response: WeeklySummaryResponse = {
      weekStart: groups[0]?.week_start ?? null,
      ...totals,
      overview: ai.overview,
      priorities: ai.priorities,
      generatedAt: new Date().toISOString(),
    };
    return json(response);
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error("weekly-summary: AI Gateway falhou", {
        code: error.code,
        httpStatus: error.httpStatus,
        outcome: error.outcome,
        ids: error.ids,
      });
      return json({ error: "ai_unavailable" }, 503);
    }
    console.error("weekly-summary: erro", error instanceof Error ? error.message : String(error));
    return json({ error: "summary_failed" }, 500);
  }
};

export default handler;
