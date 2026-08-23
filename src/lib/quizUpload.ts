import { invokeFunction } from "@/lib/invokeFunction";
import { supabase } from "@/integrations/supabase/client";
import { isSignedUploadEnabled } from "@/lib/featureFlags";

export type QuizUploadResult = { url: string; path?: string };

/**
 * Caminho legado: o arquivo trafega pela edge function `quiz-upload`,
 * que grava no bucket usando a service role.
 */
async function uploadViaServiceRole(file: File): Promise<QuizUploadResult> {
  const fd = new FormData();
  fd.append("file", file);
  const { data, error } = await invokeFunction("quiz-upload", { body: fd });
  if (error) throw new Error(error.message || "Falha na função quiz-upload");
  if (!data?.url) throw new Error("Resposta sem URL do arquivo");
  return { url: data.url as string, path: data.path as string | undefined };
}

/**
 * Caminho novo (feature-flag VITE_SIGNED_UPLOAD): a edge function apenas
 * emite um token de upload assinado; o binário vai direto do browser para o
 * Storage, sem passar pela service role nem pela função.
 */
async function uploadViaSignedUrl(file: File): Promise<QuizUploadResult> {
  const { data: created, error: createErr } = await invokeFunction("quiz-signed-upload", {
    body: { action: "create", name: file.name, type: file.type, size: file.size },
  });
  if (createErr) throw new Error(createErr.message || "Falha ao solicitar upload assinado");
  if (!created?.path || !created?.token) throw new Error("Resposta sem token de upload");

  const { error: upErr } = await supabase.storage
    .from("quiz-photos")
    .uploadToSignedUrl(created.path, created.token, file, { contentType: file.type });
  if (upErr) throw new Error(`Falha no envio ao storage: ${upErr.message}`);

  const { data: done, error: finErr } = await invokeFunction("quiz-signed-upload", {
    body: { action: "finalize", path: created.path },
  });
  if (finErr) throw new Error(finErr.message || "Falha ao confirmar upload");
  if (!done?.url) throw new Error("Resposta sem URL do arquivo");
  return { url: done.url as string, path: created.path as string };
}

/** Faz upload de uma mídia do quiz respeitando a feature-flag, com fallback seguro. */
export async function uploadQuizMedia(file: File): Promise<QuizUploadResult> {
  if (!isSignedUploadEnabled()) return uploadViaServiceRole(file);
  try {
    return await uploadViaSignedUrl(file);
  } catch (err) {
    console.warn("[quizUpload] signed upload falhou, usando fallback:", err);
    return uploadViaServiceRole(file);
  }
}
