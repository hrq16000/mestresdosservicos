import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/pmoc-send-confirmation.server-DS8cRkor.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
/**
* Envia o e-mail de confirmação (double opt-in) do checklist PMOC.
*
* Estratégia:
*  1) Se a infraestrutura de e-mails Lovable estiver pronta (template
*     `pmoc-optin-confirmation` registrado), delega para
*     `send-transactional-email`.
*  2) Caso contrário, registra no `b2b_events` que ficou pendente
*     (status `pmoc_email_pending`) e devolve 202. O usuário ainda
*     consegue confirmar manualmente via link exibido na tela de sucesso
*     do pré-cadastro.
*
* A função NUNCA quebra a UX — qualquer erro vira "pendente".
*/
var SITE = "https://www.mestredosservicos.com.br";
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		...corsHeaders,
		"Content-Type": "application/json"
	}
});
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	let payload;
	try {
		payload = await req.json();
	} catch {
		return json({ error: "invalid_json" }, 400);
	}
	const { email, nome, token } = payload ?? {};
	if (!email || !token || !nome) return json({ error: "missing_fields" }, 400);
	const supabase = createClient(processModule.env["SUPABASE_URL"] ?? "", processModule.env["SUPABASE_SERVICE_ROLE_KEY"] ?? "");
	const confirmUrl = `${SITE}/pmoc/verificar?token=${encodeURIComponent(token)}`;
	try {
		const { error } = await supabase.functions.invoke("send-transactional-email", { body: {
			templateName: "pmoc-optin-confirmation",
			recipientEmail: email,
			idempotencyKey: `pmoc-optin-${token}`,
			templateData: {
				nome,
				confirmUrl
			}
		} });
		if (error) throw error;
		await supabase.from("b2b_events").insert([{
			event_name: "pmoc_email_sent",
			page_path: "/facilities/checklist-pmoc",
			metadata: {
				email,
				token_prefix: token.slice(0, 8)
			}
		}]);
		return json({
			ok: true,
			channel: "email"
		});
	} catch (err) {
		await supabase.from("b2b_events").insert([{
			event_name: "pmoc_email_pending",
			page_path: "/facilities/checklist-pmoc",
			metadata: {
				email,
				token_prefix: token.slice(0, 8),
				reason: String(err).slice(0, 200)
			}
		}]);
		return json({
			ok: true,
			channel: "manual_link",
			confirmUrl
		}, 202);
	}
};
//#endregion
export { handler as default };
