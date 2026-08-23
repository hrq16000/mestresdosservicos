import { n as supabase } from "./client-BTWyry7t.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invokeFunction-Dx1VqJ4V.js
/**
* Camada única de invocação de funções de backend.
*
* As funções já trazidas para dentro do app (TanStack Start) são chamadas
* via `/api/fn/<nome>`; as que continuam hospedadas fora (cron, MCP) caem
* automaticamente no caminho antigo. A assinatura é a mesma de
* `supabase.functions.invoke`, então os call sites não mudam.
*/
var PORTED = /* @__PURE__ */ new Set([
	"notify-admin",
	"notify-b2b-lead",
	"pmoc-send-confirmation",
	"b2b-intake",
	"quiz-upload",
	"quiz-signed-upload",
	"quiz-delete",
	"os-status-lookup",
	"partner-self-service",
	"match-article-assets",
	"lighthouse-run",
	"sitemap-status"
]);
async function invokeFunction(name, options) {
	if (!PORTED.has(name)) {
		const { data, error } = await supabase.functions.invoke(name, options);
		return {
			data: data ?? null,
			error: error ? { message: error.message } : null
		};
	}
	try {
		const headers = new Headers();
		const { data: sessionData } = await supabase.auth.getSession();
		const token = sessionData.session?.access_token;
		if (token) headers.set("Authorization", `Bearer ${token}`);
		const body = options?.body;
		let payload;
		if (body instanceof FormData) payload = body;
		else if (body !== void 0) {
			headers.set("Content-Type", "application/json");
			payload = JSON.stringify(body);
		}
		const res = await fetch(`/api/fn/${name}`, {
			method: "POST",
			headers,
			body: payload
		});
		const text = await res.text();
		let parsed = null;
		try {
			parsed = text ? JSON.parse(text) : null;
		} catch {
			parsed = text;
		}
		if (!res.ok) {
			const message = (parsed && typeof parsed === "object" && "error" in parsed ? String(parsed.error) : null) ?? `HTTP ${res.status}`;
			return {
				data: parsed,
				error: { message }
			};
		}
		return {
			data: parsed,
			error: null
		};
	} catch (err) {
		return {
			data: null,
			error: { message: err instanceof Error ? err.message : "network_error" }
		};
	}
}
//#endregion
export { invokeFunction as t };
