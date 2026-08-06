/**
 * Feature flags lidos do `.env` (build-time, prefixados com VITE_).
 * Default: rota /triagem-preview sempre habilitada para QA mesmo se a flag
 * não estiver setada — só é bloqueada se vier explicitamente "false".
 */
const raw = (key: string) =>
  (import.meta.env?.[key] ?? "").toString().trim().toLowerCase();

export const isTriageEnabled = (opts: { previewRoute?: boolean } = {}) => {
  const v = raw("VITE_TRIAGE_ENABLED");
  if (v === "false" || v === "0" || v === "off") return false;
  if (v === "true" || v === "1" || v === "on") return true;
  // Default: liberado apenas dentro da rota /triagem-preview
  return Boolean(opts.previewRoute);
};

/**
 * Uploads de mídia do quiz via signed upload URL (browser → Storage direto),
 * substituindo o caminho que trafega pela edge function com service role.
 * Default: desligado (opt-in por `VITE_SIGNED_UPLOAD`).
 */
export const isSignedUploadEnabled = () => {
  const v = raw("VITE_SIGNED_UPLOAD");
  return v === "true" || v === "1" || v === "on";
};