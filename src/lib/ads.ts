/**
 * Carregamento do AdSense condicionado ao consentimento (LGPD).
 * O script só é injetado quando o usuário aceitou os cookies de medição/anúncios.
 */
export const ADSENSE_CLIENT = "ca-pub-3762170279587706";
const STORAGE_KEY = "mds_consent";
const SESSION_KEY = "mds_consent_session";
export const CONSENT_POLICY_VERSION = "2026-08-08";

export type ConsentChoice = "all" | "analytics" | "denied";

export type ConsentPreferences = {
  analytics: boolean;
  ads: boolean;
};

export const readConsentPreferences = (): ConsentPreferences => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return {
      analytics: value === "granted" || value === "analytics",
      ads: value === "granted",
    };
  } catch {
    return { analytics: false, ads: false };
  }
};

export const hasAdsConsent = (): boolean => {
  return readConsentPreferences().ads;
};

/**
 * Consent Mode v2: sincroniza o estado de consentimento com o gtag.
 * A personalização de anúncios só é liberada após o aceite explícito.
 */
export const updateConsentMode = (preferences: ConsentPreferences | boolean) => {
  if (typeof window === "undefined") return;
  const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof g !== "function") return;
  const selected = typeof preferences === "boolean"
    ? { analytics: preferences, ads: preferences }
    : preferences;
  const ads = selected.ads ? "granted" : "denied";
  const analytics = selected.analytics ? "granted" : "denied";
  g("consent", "update", {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: analytics,
  });
};

export const getConsentSessionId = (): string => {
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
export const resetAdsConsent = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* noop */
  }
  if (typeof document !== "undefined") {
    document.documentElement.removeAttribute("data-mds-consent");
  }
  updateConsentMode(false);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("mds-consent-reopen"));
  }
};

export const loadAdSense = () => {
  if (typeof document === "undefined") return;
  if (!hasAdsConsent()) return;
  if (document.querySelector('script[data-mds-adsense="1"]')) return;
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.dataset.mdsAdsense = "1";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(s);
};
