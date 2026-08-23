import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz-upload.server-CEZmIcil.js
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
var fail = (code, message, status, step = "upload") => new Response(JSON.stringify({
	error: message,
	code,
	step
}), {
	status,
	headers: {
		...corsHeaders,
		"Content-Type": "application/json"
	}
});
var humanSize = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
var handler = async (req) => {
	if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
	try {
		if (req.method !== "POST") return fail("method_not_allowed", "Método não suportado.", 405);
		let form;
		try {
			form = await req.formData();
		} catch {
			return fail("missing_file", "Não foi possível ler o arquivo enviado.", 400);
		}
		const file = form.get("file");
		if (!(file instanceof File)) return fail("missing_file", "Anexe um arquivo (vídeo ou imagem) para enviar.", 400);
		if (file.name.length > MAX_NAME_LEN) return fail("name_too_long", "Nome do arquivo é muito longo. Renomeie e tente novamente.", 400);
		if (!ALLOWED.includes(file.type)) return fail("invalid_type", `Formato "${file.type || "desconhecido"}" não suportado. Envie MP4, MOV, WebM, JPG, PNG, WebP ou HEIC.`, 415);
		if (file.size > MAX_BYTES) return fail("file_too_large", `Arquivo de ${humanSize(file.size)} excede o limite de ${humanSize(MAX_BYTES)}. Reduza o vídeo e tente novamente.`, 413);
		const url = processModule.env["SUPABASE_URL"];
		const serviceKey = processModule.env["SUPABASE_SERVICE_ROLE_KEY"];
		const admin = createClient(url, serviceKey);
		const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
		const id = crypto.randomUUID();
		const path = `${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}/${id}.${ext}`;
		const { error: upErr } = await admin.storage.from("quiz-photos").upload(path, file, {
			contentType: file.type,
			upsert: false
		});
		if (upErr) return fail("upload_failed", `Falha no envio: ${upErr.message}`, 500);
		const { data: signed, error: signErr } = await admin.storage.from("quiz-photos").createSignedUrl(path, 31536e3);
		if (signErr || !signed?.signedUrl) return fail("upload_failed", `Falha ao assinar URL: ${signErr?.message ?? "desconhecido"}`, 500);
		try {
			const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("cf-connecting-ip") || null;
			await admin.from("storage_audit_log").insert({
				bucket: "quiz-photos",
				object_path: path,
				action: "upload",
				actor_role: "service_role",
				ip_address: ip,
				user_agent: req.headers.get("user-agent")?.slice(0, 500) || null,
				metadata: {
					size: file.size,
					type: file.type,
					name: file.name.slice(0, 180)
				}
			});
		} catch (auditErr) {
			console.error("[quiz-upload] audit log failed:", auditErr);
		}
		return new Response(JSON.stringify({
			url: signed.signedUrl,
			path
		}), {
			status: 200,
			headers: {
				...corsHeaders,
				"Content-Type": "application/json"
			}
		});
	} catch (e) {
		return fail("internal_error", e.message || "Erro interno.", 500);
	}
};
//#endregion
export { handler as default };
