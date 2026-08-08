/**
 * Carregamento do AdSense condicionado ao consentimento (LGPD).
 * O script só é injetado quando o usuário aceitou os cookies de medição/anúncios.
 */
export const ADSENSE_CLIENT = "ca-pub-3762170279587706";
const STORAGE_KEY = "mds_consent";

export const hasAdsConsent = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "granted";
  } catch {
    return false;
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
