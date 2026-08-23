import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz-signed-upload.server-60MCihvD.js
var corsHeaders = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
	"Access-Control-Allow-Methods": "POST, OPTIONS"
};
var ALLOWED = [
	"image/jpeg",
	"image/png",
	"image/webp",
	"image/heic",
	"image/heif",
	"video/mp4",
	"video/quicktime",
	"video/webm",
	"video/x-matroska",
	"video/3gpp"
];
var MAX_BYTES = 52428800;
var MAX_NAME_LEN = 180;
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		...corsHeaders,
		"Content-Type": "application/json"
	}
});
var fail = (code, message, status) => json({
	error: message,
	code,
	step: "signed-upload"
}, status);
var safePath = (p) => typeof p === "string" && /^\d{4}-\d{2}-\d{2}\/[a-f0-9-]{36}\.[a-z0-9]{1,8}$/.test(p);
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	if (req.method !== "POST") return fail("method_not_allowed", "Método não suportado.", 405);
	try {
		const body = await req.json().catch(() => null);
		if (!body?.action) return fail("invalid_body", "Corpo inválido.", 400);
		const admin = createClient(processModule.env["SUPABASE_URL"], processModule.env["SUPABASE_SERVICE_ROLE_KEY"]);
		if (body.action === "create") {
			const name = String(body.name ?? "");
			const type = String(body.type ?? "");
			const size = Number(body.size ?? 0);
			if (!name || name.length > MAX_NAME_LEN) return fail("name_too_long", "Nome do arquivo inválido ou muito longo.", 400);
			if (!ALLOWED.includes(type)) return fail("invalid_type", `Formato "${type || "desconhecido"}" não suportado.`, 415);
			if (!Number.isFinite(size) || size <= 0 || size > MAX_BYTES) return fail("file_too_large", `Arquivo excede o limite de ${(MAX_BYTES / 1024 / 1024).toFixed(0)} MB.`, 413);
			const ext = (name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "jpg";
			const path = `${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
			const { data, error } = await admin.storage.from("quiz-photos").createSignedUploadUrl(path);
			if (error || !data?.token) return fail("sign_failed", `Falha ao assinar upload: ${error?.message ?? "desconhecido"}`, 500);
			return json({
				path,
				token: data.token,
				signedUrl: data.signedUrl
			});
		}
		if (body.action === "finalize") {
			const path = body.path;
			if (!safePath(path)) return fail("invalid_path", "Path inválido.", 400);
			const folder = path.split("/")[0];
			const file = path.split("/")[1];
			const { data: list } = await admin.storage.from("quiz-photos").list(folder, {
				search: file,
				limit: 1
			});
			const found = list?.find((o) => o.name === file);
			if (!found) return fail("not_found", "Arquivo não encontrado no storage.", 404);
			const { data: signed, error: signErr } = await admin.storage.from("quiz-photos").createSignedUrl(path, 31536e3);
			if (signErr || !signed?.signedUrl) return fail("sign_failed", `Falha ao assinar URL: ${signErr?.message ?? "desconhecido"}`, 500);
			try {
				const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("cf-connecting-ip") || null;
				await admin.from("storage_audit_log").insert({
					bucket: "quiz-photos",
					object_path: path,
					action: "upload",
					actor_role: "anon_signed_url",
					ip_address: ip,
					user_agent: req.headers.get("user-agent")?.slice(0, 500) || null,
					metadata: {
						size: found.metadata?.size ?? null,
						type: found.metadata?.mimetype ?? null,
						flow: "signed_upload"
					}
				});
			} catch (auditErr) {
				console.error("[quiz-signed-upload] audit log failed:", auditErr);
			}
			return json({
				url: signed.signedUrl,
				path
			});
		}
		return fail("invalid_action", "Ação desconhecida.", 400);
	} catch (e) {
		return fail("internal_error", e.message || "Erro interno.", 500);
	}
};
//#endregion
export { handler as default };
