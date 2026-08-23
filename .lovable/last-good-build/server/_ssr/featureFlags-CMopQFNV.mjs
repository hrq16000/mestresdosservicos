//#region node_modules/.nitro/vite/services/ssr/assets/featureFlags-CMopQFNV.js
/**
* Feature flags lidos do `.env` (build-time, prefixados com VITE_).
* Default: rota /triagem-preview sempre habilitada para QA mesmo se a flag
* não estiver setada — só é bloqueada se vier explicitamente "false".
*/
var raw = (key) => ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_APP_RELEASE": "202608230547",
	"VITE_SUPABASE_ANON_KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k",
	"VITE_SUPABASE_PROJECT_ID": "vylpjfshosvsyntqwbmc",
	"VITE_SUPABASE_PUBLISHABLE_KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bHBqZnNob3N2c3ludHF3Ym1jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTI5MDAsImV4cCI6MjA4OTI2ODkwMH0.BK0-gAUASlVukbJTH0VzlzwZUDFvcic7r_4Ig99Pk9k",
	"VITE_SUPABASE_URL": "https://vylpjfshosvsyntqwbmc.supabase.co",
	"VITE_TRIAGE_ENABLED": "true"
}[key] ?? "").toString().trim().toLowerCase();
var isTriageEnabled = (opts = {}) => {
	const v = raw("VITE_TRIAGE_ENABLED");
	if (v === "false" || v === "0" || v === "off") return false;
	if (v === "true" || v === "1" || v === "on") return true;
	return Boolean(opts.previewRoute);
};
/**
* Uploads de mídia do quiz via signed upload URL (browser → Storage direto),
* substituindo o caminho que trafega pela edge function com service role.
* Default: desligado (opt-in por `VITE_SIGNED_UPLOAD`).
*/
var isSignedUploadEnabled = () => {
	const v = raw("VITE_SIGNED_UPLOAD");
	return v === "true" || v === "1" || v === "on";
};
//#endregion
export { isTriageEnabled as n, isSignedUploadEnabled as t };
