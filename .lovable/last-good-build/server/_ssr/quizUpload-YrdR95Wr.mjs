import { n as supabase } from "./client-BTWyry7t.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
import { t as isSignedUploadEnabled } from "./featureFlags-BF4xn3f9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quizUpload-YrdR95Wr.js
/**
* Caminho legado: o arquivo trafega pela edge function `quiz-upload`,
* que grava no bucket usando a service role.
*/
async function uploadViaServiceRole(file) {
	const fd = new FormData();
	fd.append("file", file);
	const { data, error } = await invokeFunction("quiz-upload", { body: fd });
	if (error) throw new Error(error.message || "Falha na função quiz-upload");
	if (!data?.url) throw new Error("Resposta sem URL do arquivo");
	return {
		url: data.url,
		path: data.path
	};
}
/**
* Caminho novo (feature-flag VITE_SIGNED_UPLOAD): a edge function apenas
* emite um token de upload assinado; o binário vai direto do browser para o
* Storage, sem passar pela service role nem pela função.
*/
async function uploadViaSignedUrl(file) {
	const { data: created, error: createErr } = await invokeFunction("quiz-signed-upload", { body: {
		action: "create",
		name: file.name,
		type: file.type,
		size: file.size
	} });
	if (createErr) throw new Error(createErr.message || "Falha ao solicitar upload assinado");
	if (!created?.path || !created?.token) throw new Error("Resposta sem token de upload");
	const { error: upErr } = await supabase.storage.from("quiz-photos").uploadToSignedUrl(created.path, created.token, file, { contentType: file.type });
	if (upErr) throw new Error(`Falha no envio ao storage: ${upErr.message}`);
	const { data: done, error: finErr } = await invokeFunction("quiz-signed-upload", { body: {
		action: "finalize",
		path: created.path
	} });
	if (finErr) throw new Error(finErr.message || "Falha ao confirmar upload");
	if (!done?.url) throw new Error("Resposta sem URL do arquivo");
	return {
		url: done.url,
		path: created.path
	};
}
/** Faz upload de uma mídia do quiz respeitando a feature-flag, com fallback seguro. */
async function uploadQuizMedia(file) {
	if (!isSignedUploadEnabled()) return uploadViaServiceRole(file);
	try {
		return await uploadViaSignedUrl(file);
	} catch (err) {
		console.warn("[quizUpload] signed upload falhou, usando fallback:", err);
		return uploadViaServiceRole(file);
	}
}
//#endregion
export { uploadQuizMedia as t };
