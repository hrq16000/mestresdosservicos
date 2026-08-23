//#region node_modules/.nitro/vite/services/ssr/assets/ads-BhmM6Du-.js
/**
* Carregamento do AdSense condicionado ao consentimento (LGPD).
* O script só é injetado quando o usuário aceitou os cookies de medição/anúncios.
*/
var ADSENSE_CLIENT = "ca-pub-3762170279587706";
var STORAGE_KEY = "mds_consent";
var SESSION_KEY = "mds_consent_session";
var CONSENT_POLICY_VERSION = "2026-08-08";
var readConsentPreferences = () => {
	try {
		const value = localStorage.getItem(STORAGE_KEY);
		return {
			analytics: value === "granted" || value === "analytics",
			ads: value === "granted"
		};
	} catch {
		return {
			analytics: false,
			ads: false
		};
	}
};
var hasAdsConsent = () => {
	return readConsentPreferences().ads;
};
/**
* Consent Mode v2: sincroniza o estado de consentimento com o gtag.
* A personalização de anúncios só é liberada após o aceite explícito.
*/
var updateConsentMode = (preferences) => {
	if (typeof window === "undefined") return;
	const g = window.gtag;
	if (typeof g !== "function") return;
	const selected = typeof preferences === "boolean" ? {
		analytics: preferences,
		ads: preferences
	} : preferences;
	const ads = selected.ads ? "granted" : "denied";
	g("consent", "update", {
		ad_storage: ads,
		ad_user_data: ads,
		ad_personalization: ads,
		analytics_storage: selected.analytics ? "granted" : "denied"
	});
};
var getConsentSessionId = () => {
	try {
		const cached = localStorage.getItem(SESSION_KEY);
		if (cached) return cached;
		const id = crypto.randomUUID();
		localStorage.setItem(SESSION_KEY, id);
		return id;
	} catch {
		return `consent-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
	}
};
/** Limpa a decisão salva para reexibir o banner (gerenciar preferências). */
var resetAdsConsent = () => {
	try {
		localStorage.removeItem(STORAGE_KEY);
	} catch {}
	updateConsentMode(false);
};
var loadAdSense = () => {
	if (typeof document === "undefined") return;
	if (!hasAdsConsent()) return;
	if (document.querySelector("script[data-mds-adsense=\"1\"]")) return;
	const s = document.createElement("script");
	s.async = true;
	s.crossOrigin = "anonymous";
	s.dataset.mdsAdsense = "1";
	s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
	document.head.appendChild(s);
};
//#endregion
export { loadAdSense as a, updateConsentMode as c, hasAdsConsent as i, CONSENT_POLICY_VERSION as n, readConsentPreferences as o, getConsentSessionId as r, resetAdsConsent as s, ADSENSE_CLIENT as t };
