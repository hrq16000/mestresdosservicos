import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { i as enumType, o as objectType, s as stringType } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/b2b-intake.server-CM52072l.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
var BodySchema = objectType({
	nome: stringType().trim().min(2).max(160),
	organizacao: stringType().trim().min(2).max(200),
	cnpj: stringType().trim().regex(/^\d{14}$/),
	email: stringType().trim().email().max(200),
	telefone: stringType().trim().min(10).max(20),
	mensagem: stringType().trim().max(800).optional().nullable(),
	segmento: enumType([
		"condominio",
		"imobiliaria",
		"empresa",
		"alto_padrao",
		"outro"
	]).default("condominio"),
	cidade: stringType().trim().max(120).optional().nullable(),
	origem: stringType().trim().max(120).default("facilities_hub")
});
function generateProtocol() {
	const d = /* @__PURE__ */ new Date();
	return `MDS-${`${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}
function buildWaUrl(waNumber, p) {
	const lines = [
		`[B2B • ${p.segmento}] Protocolo ${p.protocol}`,
		`${p.nome} — ${p.organizacao} (CNPJ ${p.cnpj})`,
		p.cidade ? `Cidade: ${p.cidade}` : null,
		p.mensagem ? `Escopo: ${p.mensagem}` : null,
		"Aceito os Termos e a LGPD e autorizo o contato."
	].filter(Boolean);
	return `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), {
		status: 405,
		headers: {
			...corsHeaders,
			"Content-Type": "application/json"
		}
	});
	const SUPABASE_URL = processModule.env["SUPABASE_URL"];
	const SERVICE_ROLE = processModule.env["SUPABASE_SERVICE_ROLE_KEY"];
	const WA_NUMBER = processModule.env["VITE_WHATSAPP_B2B"] || "5541997452053";
	try {
		const json = await req.json();
		const parsed = BodySchema.safeParse(json);
		if (!parsed.success) return new Response(JSON.stringify({
			error: "validation",
			details: parsed.error.flatten().fieldErrors
		}), {
			status: 400,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
		const data = parsed.data;
		const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, { auth: {
			persistSession: false,
			autoRefreshToken: false
		} });
		let protocol = generateProtocol();
		let inserted = null;
		let lastErr = null;
		for (let i = 0; i < 3; i++) {
			const { data: row, error } = await supabase.from("b2b_leads").insert({
				protocol,
				segmento: data.segmento,
				nome: data.nome,
				organizacao: `${data.organizacao} (CNPJ ${data.cnpj})`,
				email: data.email,
				telefone: data.telefone,
				mensagem: data.mensagem || null,
				cidade: data.cidade || null,
				origem: data.origem,
				lgpd_consent: true,
				lgpd_consent_at: (/* @__PURE__ */ new Date()).toISOString(),
				user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
				status: "novo"
			}).select("id").single();
			if (!error) {
				inserted = row;
				break;
			}
			lastErr = error;
			const msg = String(error.message || "");
			if (msg.includes("b2b_leads_protocol_uidx") || msg.toLowerCase().includes("duplicate")) {
				protocol = generateProtocol();
				continue;
			}
			break;
		}
		if (!inserted) {
			console.error("b2b-intake insert failed", lastErr);
			return new Response(JSON.stringify({ error: "insert_failed" }), {
				status: 500,
				headers: {
					...corsHeaders,
					"Content-Type": "application/json"
				}
			});
		}
		const waUrl = buildWaUrl(WA_NUMBER, {
			protocol,
			segmento: data.segmento,
			nome: data.nome,
			organizacao: data.organizacao,
			cnpj: data.cnpj,
			cidade: data.cidade,
			mensagem: data.mensagem
		});
		try {
			supabase.functions.invoke("notify-b2b-lead", { body: {
				protocol,
				segmento: data.segmento,
				nome: data.nome,
				email: data.email,
				telefone: data.telefone,
				organizacao: `${data.organizacao} (CNPJ ${data.cnpj})`,
				cidade: data.cidade ?? null,
				mensagem: data.mensagem ?? null,
				origem: data.origem
			} }).catch(() => void 0);
		} catch (_) {}
		return new Response(JSON.stringify({
			ok: true,
			protocol,
			waUrl,
			id: inserted.id
		}), {
			status: 200,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	} catch (err) {
		console.error("b2b-intake error", err);
		return new Response(JSON.stringify({ error: "server_error" }), {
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
