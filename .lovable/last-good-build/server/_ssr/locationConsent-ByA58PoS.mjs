import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as supabase } from "./client-BTWyry7t.mjs";
import { a as getSessionId } from "./userLocation-9S0vb1V_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/locationConsent-ByA58PoS.js
var locationConsent_exports = /* @__PURE__ */ __exportAll({ logLocationConsent: () => logLocationConsent });
var logLocationConsent = async (params) => {
	try {
		await supabase.from("location_consent_log").insert({
			session_id: getSessionId(),
			source: params.source,
			provider: params.provider ?? null,
			city: params.city ?? null,
			neighborhood: params.neighborhood ?? null,
			region: params.region ?? null,
			country: params.country ?? null,
			consent: !!params.consent,
			page_path: typeof window !== "undefined" ? window.location.pathname.slice(0, 300) : null,
			user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 300) : null
		});
	} catch {}
};
//#endregion
export { logLocationConsent as n, locationConsent_exports as t };
