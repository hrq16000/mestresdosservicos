import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/partner-self-service.server-B1FrQiwP.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
var onlyDigits = (s) => (s || "").replace(/\D/g, "");
var handler = async (req) => {
	const SUPABASE_URL = processModule.env["SUPABASE_URL"];
	const SERVICE_KEY = processModule.env["SUPABASE_SERVICE_ROLE_KEY"];
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	if (req.method !== "POST") return new Response(JSON.stringify({ error: "method_not_allowed" }), {
		status: 405,
		headers: {
			...corsHeaders,
			"Content-Type": "application/json"
		}
	});
	try {
		const body = await req.json().catch(() => ({}));
		const action = String(body.action || "lookup");
		const phone = onlyDigits(String(body.phone || ""));
		if (phone.length < 10 || phone.length > 15) return new Response(JSON.stringify({ error: "invalid_phone" }), {
			status: 400,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const supabase = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
		const last4 = String(body.last4 || "").trim();
		const { data: rows, error } = await supabase.from("partner_registrations").select("id, nome, telefone, cidade, uf, especialidade, experiencia, observacoes, status, confirmed_location, created_at").order("created_at", { ascending: false }).limit(50);
		if (error) throw error;
		const match = (rows || []).find((r) => onlyDigits(r.telefone || "").endsWith(phone.slice(-10)));
		if (!match) return new Response(JSON.stringify({ found: false }), { headers: {
			...corsHeaders,
			"Content-Type": "application/json"
		} });
		if (action === "lookup") return new Response(JSON.stringify({
			found: true,
			registration: match
		}), { headers: {
			...corsHeaders,
			"Content-Type": "application/json"
		} });
		if (action === "update") {
			if (!last4 || onlyDigits(match.telefone).slice(-4) !== last4) return new Response(JSON.stringify({ error: "verification_failed" }), {
				status: 403,
				headers: {
					...corsHeaders,
					"Content-Type": "application/json"
				}
			});
			const patch = {};
			if (typeof body.cidade === "string") patch.cidade = body.cidade.trim().slice(0, 120);
			if (typeof body.uf === "string") patch.uf = body.uf.trim().toUpperCase().slice(0, 2);
			if (typeof body.observacoes === "string") patch.observacoes = body.observacoes.slice(0, 1e3);
			if (typeof body.confirmed_location === "boolean") patch.confirmed_location = body.confirmed_location;
			if (Object.keys(patch).length === 0) return new Response(JSON.stringify({ error: "nothing_to_update" }), {
				status: 400,
				headers: {
					...corsHeaders,
					"Content-Type": "application/json"
				}
			});
			const { data: updated, error: upErr } = await supabase.from("partner_registrations").update(patch).eq("id", match.id).select().maybeSingle();
			if (upErr) throw upErr;
			return new Response(JSON.stringify({
				found: true,
				registration: updated
			}), { headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			} });
		}
		return new Response(JSON.stringify({ error: "unknown_action" }), {
			status: 400,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	} catch (e) {
		return new Response(JSON.stringify({ error: String(e.message || e) }), {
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
