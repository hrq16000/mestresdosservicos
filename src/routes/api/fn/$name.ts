import { createFileRoute } from "@tanstack/react-router";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

async function dispatch(name: string, request: Request): Promise<Response> {
  const { portedFunctions } = await import("@/lib/server/fn-registry.server");
  const loader = portedFunctions[name];
  if (!loader) {
    return new Response(JSON.stringify({ error: "not_found", name }), {
      status: 404,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }
  const mod = await loader();
  return mod.default(request);
}

export const Route = createFileRoute("/api/fn/$name")({
  server: {
    handlers: {
      OPTIONS: () => new Response("ok", { headers: cors }),
      GET: ({ request, params }) => dispatch(params.name, request),
      POST: ({ request, params }) => dispatch(params.name, request),
    },
  },
});
