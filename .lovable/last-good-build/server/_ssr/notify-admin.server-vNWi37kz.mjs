import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/notify-admin.server-vNWi37kz.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
function buildMessage(p) {
	const d = p.data ?? {};
	if (p.type === "frontend_error") {
		const r = p.record ?? {};
		return [
			"🚨 *Erro de frontend*",
			`🔖 ${r.type || "-"}  •  rel ${r.release || "-"}`,
			`📍 ${String(r.route || r.url || "-").slice(0, 120)}`,
			`👤 ${r.userEmail || r.userId || "anônimo"}`,
			`💬 ${String(r.message || "").slice(0, 200)}`
		].join("\n");
	}
	if (p.type === "quiz") return [
		"🚨 *Nova solicitação no site*",
		`👤 ${d.nome || "-"}`,
		`📱 ${d.telefone || "-"}`,
		`🛠️ ${d.servico || "-"}`,
		`📍 ${d.bairro || ""} ${d.cidade || ""}`.trim(),
		`⏱️ ${d.urgencia || "-"}`,
		d.descricao ? `📝 ${String(d.descricao).slice(0, 180)}` : ""
	].filter(Boolean).join("\n");
	if (p.type === "partner_status") return [
		`${d.status === "approved" ? "✅" : d.status === "rejected" ? "❌" : "🔄"} *Parceiro ${d.status}*`,
		`👤 ${d.nome || "-"}  (${d.telefone || "-"})`,
		`🧰 ${d.especialidade || "-"} — ${d.cidade || ""}/${d.uf || ""}`
	].join("\n");
	if (p.type === "quiz_status") return [
		`🔄 *Solicitação atualizada → ${d.status}*`,
		`👤 ${d.nome || "-"} (${d.telefone || "-"})`,
		`🛠️ ${d.servico || "-"} — ${d.bairro || ""} ${d.cidade || ""}`.trim()
	].join("\n");
	return [
		"🤝 *Novo cadastro de parceiro*",
		`👤 ${d.nome || "-"}`,
		`📱 ${d.telefone || "-"}`,
		`🧰 ${d.especialidade || "-"} (${d.experiencia || "-"})`,
		`📍 ${d.cidade || ""}/${d.uf || ""}`
	].join("\n");
}
async function sendCallMeBot(message) {
	const phone = processModule.env["CALLMEBOT_PHONE"];
	const apikey = processModule.env["CALLMEBOT_API_KEY"];
	if (!phone || !apikey) return {
		ok: false,
		status: 0,
		body: "CallMeBot secrets missing"
	};
	const url = `https://api.callmebot.com/whatsapp.php?phone=${phone.replace(/\D/g, "")}&text=${encodeURIComponent(message)}&apikey=${apikey}`;
	const res = await fetch(url, { method: "GET" });
	const body = await res.text();
	return {
		ok: res.ok,
		status: res.status,
		body: body.slice(0, 300)
	};
}
async function sendAlertEmail(subject, html) {
	const to = processModule.env["ADMIN_NOTIFICATION_EMAIL"];
	if (!to) return {
		ok: false,
		info: "ADMIN_NOTIFICATION_EMAIL not set"
	};
	try {
		const url = `${processModule.env["SUPABASE_URL"]}/functions/v1/send-transactional-email`;
		const res = await fetch(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${processModule.env["SUPABASE_SERVICE_ROLE_KEY"] ?? ""}`
			},
			body: JSON.stringify({
				templateName: "frontend-error-alert",
				recipientEmail: to,
				idempotencyKey: `fe-alert-${Date.now()}`,
				templateData: {
					subject,
					html
				}
			})
		});
		return {
			ok: res.ok,
			info: `transactional ${res.status}`
		};
	} catch (e) {
		return {
			ok: false,
			info: e instanceof Error ? e.message : String(e)
		};
	}
}
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	try {
		const payload = await req.json();
		if (!payload?.type) return new Response(JSON.stringify({ error: "invalid payload" }), {
			status: 400,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const message = buildMessage(payload);
		const wa = payload.type !== "frontend_error" || payload.alertWhatsApp ? await sendCallMeBot(message) : {
			ok: true,
			status: 0,
			body: "skipped"
		};
		let email = null;
		if (payload.type === "frontend_error" && payload.alertEmail) {
			const r = payload.record ?? {};
			email = await sendAlertEmail(`🚨 [MDS] ${r.type} em ${String(r.route || "/").slice(0, 80)}`, `<pre style="font:12px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;">${message}\n\nstack:\n${String(r.stack || "(sem stack)").slice(0, 4e3)}\n\nrecord:\n${JSON.stringify(r, null, 2).slice(0, 6e3)}</pre>`);
		}
		console.log("notify-admin", payload.type, "wa.status=", wa.status, wa.body, "email=", email?.info ?? "-");
		return new Response(JSON.stringify({
			success: true,
			whatsapp: wa,
			email
		}), {
			status: 200,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	} catch (e) {
		const msg = e instanceof Error ? e.message : String(e);
		console.error("notify-admin error", msg);
		return new Response(JSON.stringify({
			success: false,
			error: msg
		}), {
			status: 500,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	}
};
//#endregion
export { handler as default };
