import { getUtms } from "@/lib/utm";
import { persistFunnelEvent, type FunnelEventType } from "@/lib/funnelEvents";

/** Mapa evento GA4 → evento persistido em `click_events` (allowlist fechada). */
const FUNNEL_MAP: Record<string, FunnelEventType> = {
  whatsapp_quiz_open: "wa_funnel_open",
  whatsapp_quiz_step: "wa_funnel_step",
  whatsapp_quiz_step_skipped: "wa_funnel_step",
  whatsapp_quiz_submit: "wa_funnel_submit",
  whatsapp_click: "wa_click",
  // Chamadas telefônicas entram como clique de CTA, diferenciadas por
  // `metadata.channel = "call"` para o painel de conversão consolidado.
  phone_click: "wa_click",
};

/**
 * Nomes canônicos de conversão no GA4. Mantemos os eventos legados
 * (`whatsapp_click` / `phone_click`) para não quebrar relatórios antigos e
 * espelhamos cada disparo com o nome novo usado nas conversões do GA4.
 */
const GA4_ALIAS: Record<string, string> = {
  whatsapp_click: "click_whatsapp",
  phone_click: "click_call",
};

/**
 * Click/conversion tracking helper.
 * Envia para Google Ads (gtag) + dataLayer (GTM/GA4) sem quebrar se nada existir.
 */
type TrackParams = {
  event: string;
  label?: string;
  category?: string;
  city?: string;
  neighborhood?: string;
  address?: string;
  service?: string;
  /** Tipo de equipamento (TV, Geladeira, Notebook, Câmera, etc.) — usado em relatórios por categoria. */
  equipmentType?: string;
  /** Onde o CTA está posicionado (hero/mid/final/float/sticky_mobile/faq). */
  placement?: string;
  surface?: string; // ex: "hero", "float", "bairro_page", "price_section"
  value?: number;
  [k: string]: unknown;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackClick(params: TrackParams) {
  try {
    if (typeof window === "undefined") return;
    // LGPD/GDPR: só dispara se o usuário consentiu com cookies de analytics.
    // Eventos essenciais (whatsapp_quiz_submit) seguem mesmo sem consentimento
    // para fins de comprovação de pedido — apenas no localStorage do próprio usuário.
    const consentRaw =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("mds_consent")
        : null;
    const consent = consentRaw === "granted" || consentRaw === "analytics";
    const isEssential = params.event === "whatsapp_quiz_submit";
    if (!consent && !isEssential) {
      return;
    }
    // GA4/Ads: normalização de origem, bairro e serviço em utm_term/utm_content.
    const slug = (v?: string) =>
      (v ?? "")
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    const origin = params.surface ?? params.placement ?? "site";
    const utm_term = slug(params.service) || "geral";
    const utm_content = [slug(origin) || "site", slug(params.neighborhood) || "sem-bairro"].join("__");

    // UTMs reais da URL de entrada (persistidos) — prevalecem sobre os derivados.
    const persisted = Object.fromEntries(
      Object.entries(getUtms()).filter(([, v]) => v !== undefined && v !== null && v !== ""),
    );

    // Segmentação por viewport (funil mobile 360/390/430) + origem do usuário.
    const w = window.innerWidth || 0;
    const viewportBucket =
      w <= 375 ? "360" : w <= 400 ? "390" : w <= 480 ? "430" : w < 1024 ? "tablet" : "desktop";
    const trafficOrigin = (() => {
      try {
        const ref = document.referrer;
        if (!ref) return "direct";
        const host = new URL(ref).hostname.replace(/^www\./, "");
        if (host === window.location.hostname.replace(/^www\./, "")) return "internal";
        if (/google\./.test(host)) return "google";
        if (/bing\./.test(host)) return "bing";
        if (/(facebook|instagram|linkedin|t\.co|twitter|x)\./.test(host)) return "social";
        if (/whatsapp/.test(host)) return "whatsapp";
        return host;
      } catch {
        return "unknown";
      }
    })();

    const payload = {
      event: params.event,
      event_category: params.category ?? "engagement",
      event_label: params.label,
      city: params.city,
      neighborhood: params.neighborhood,
      address: params.address,
      service: params.service,
      equipment_type: params.equipmentType,
      placement: params.placement,
      surface: params.surface,
      value: params.value,
      utm_term,
      utm_content,
      viewport_bucket: viewportBucket,
      viewport_width: w,
      traffic_origin: trafficOrigin,
      device_type: w < 768 ? "mobile" : w < 1024 ? "tablet" : "desktop",
      lead_channel: (() => {
        // Origem comercial do clique: Ads (gclid/utm paid), SEO local (busca
        // orgânica em rota de cidade/bairro), SEO geral, ou direto/referral.
        const qs = new URLSearchParams(window.location.search);
        const utms = getUtms() as Record<string, string | undefined>;
        const medium = (utms.utm_medium || qs.get("utm_medium") || "").toLowerCase();
        if (qs.get("gclid") || qs.get("wbraid") || qs.get("gbraid")) return "google_ads";
        if (/cpc|ppc|paid/.test(medium)) return "paid";
        const isLocalRoute = /^\/(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara|tecnicos|bairros-atendidos|cidades-atendidas|areas-atendidas)/.test(
          window.location.pathname,
        );
        if (trafficOrigin === "google" || trafficOrigin === "bing") {
          return isLocalRoute ? "seo_local" : "seo_organico";
        }
        return isLocalRoute ? "local_direto" : trafficOrigin;
      })(),
      ...persisted,
      page_path: window.location.pathname,
      // Rota de origem do clique (para agrupar leads por serviço/localidade).
      route: window.location.pathname,
      route_group: (() => {
        const seg = window.location.pathname.split("/").filter(Boolean);
        if (seg.length === 0) return "home";
        return seg[0] ?? "home";
      })(),
      route_leaf: (() => {
        const seg = window.location.pathname.split("/").filter(Boolean);
        return seg.length > 1 ? seg[seg.length - 1] : "";
      })(),
      page_title: typeof document !== "undefined" ? document.title.slice(0, 120) : undefined,
      timestamp: Date.now(),
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.gtag === "function") {
      window.gtag("event", params.event, payload);
    }
    // Espelho com o nome canônico de conversão (segmentado por device_type,
    // lead_channel — SEO local vs Google Ads — e viewport_bucket).
    const alias = GA4_ALIAS[params.event];
    if (alias) {
      const aliasPayload = { ...payload, event: alias, source_event: params.event };
      window.dataLayer.push(aliasPayload);
      if (typeof window.gtag === "function") window.gtag("event", alias, aliasPayload);
    }
    // Persistência do funil no backend (somente os 4 eventos da allowlist).
    const funnelType = FUNNEL_MAP[params.event];
    if (funnelType) {
      persistFunnelEvent({
        eventType: funnelType,
        ctaLocation: params.placement ?? params.surface,
        viewportBucket: viewportBucket,
        attributionChannel: trafficOrigin,
        service: params.service,
        equipmentType: params.equipmentType,
        city: params.city,
        neighborhood: params.neighborhood,
        metadata: {
          label: params.label,
          surface: params.surface,
          step: params.value,
          channel: params.event === "phone_click" ? "call" : "whatsapp",
          event: params.event,
          route: payload.route,
          route_group: payload.route_group,
        },
      });
    }
    // Persistência local (para painel admin /admin/conversoes)
    try {
      const KEY = "mds_events";
      const raw = localStorage.getItem(KEY);
      const arr: typeof payload[] = raw ? JSON.parse(raw) : [];
      arr.push(payload);
      // limita a 1000 eventos
      const trimmed = arr.length > 1000 ? arr.slice(arr.length - 1000) : arr;
      localStorage.setItem(KEY, JSON.stringify(trimmed));
    } catch {
      /* noop */
    }
  } catch {
    /* noop — never let tracking break the UI */
  }
}

export const trackWhatsApp = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "whatsapp_click", category: "conversion", ...extra });

export const trackPhone = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "phone_click", category: "conversion", ...extra });

export const trackQuizOpen = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "whatsapp_quiz_open", category: "conversion", ...extra });

export const trackQuizSubmit = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "whatsapp_quiz_submit", category: "conversion", ...extra });

/** Quiz fast-path acionado: deep link com serviço + cidade + (bairro|equipamento). */
export const trackQuizFastPath = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "whatsapp_quiz_fast_path", category: "engagement", ...extra });

/** Etapa pulada (ex.: fast-path pula a etapa 2 de urgência/cidade/bairro). */
export const trackQuizStepSkipped = (
  fromStep: number,
  toStep: number,
  extra: Omit<TrackParams, "event"> = {},
) =>
  trackClick({
    event: "whatsapp_quiz_step_skipped",
    category: "engagement",
    label: `from_${fromStep}_to_${toStep}`,
    value: toStep,
    ...extra,
  });

/** URL trazia params incompletos/ inválidos para o fluxo do quiz. */
export const trackQuizInvalidParams = (
  reason: string,
  extra: Omit<TrackParams, "event"> = {},
) =>
  trackClick({
    event: "whatsapp_quiz_invalid_params",
    category: "engagement",
    label: reason.slice(0, 80),
    ...extra,
  });

export const trackCommunity = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "community_join_click", category: "conversion", ...extra });

export const trackPartner = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "partner_apply_submit", category: "conversion", ...extra });

export const trackPartnerQuizOpen = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "partner_quiz_open", category: "conversion", ...extra });

export const trackPartnerQuizStep = (step: number, extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "partner_quiz_step", category: "conversion", value: step, label: `step_${step}`, ...extra });

export const trackPartnerCommunityClick = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "partner_community_click", category: "conversion", ...extra });

export const trackLeadSubmit = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "lead_submit", category: "conversion", ...extra });

export const trackBlogSearch = (query: string, results: number) =>
  trackClick({ event: "blog_search", category: "engagement", label: query.slice(0, 80), value: results });

export const trackBlogFilter = (category: string) =>
  trackClick({ event: "blog_filter_category", category: "engagement", label: category });

export const trackEstimator = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "tv_estimator_calc", category: "engagement", ...extra });

/**
 * Eventos de localização (GPS aceito, IP, manual, negado).
 * Usado para medir taxa de aceite do prompt e qualidade da detecção.
 */
export const trackLocation = (
  outcome:
    | "gps_accepted"
    | "gps_denied"
    | "gps_unavailable"
    | "ip_used"
    | "manual_set"
    | "manual_corrected",
  extra: Omit<TrackParams, "event"> = {},
) =>
  trackClick({
    event: "location_outcome",
    category: "engagement",
    label: outcome,
    ...extra,
  });

/** Clique nos itens do menu (macro categorias e subcategorias). */
export const trackNav = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "nav_click", category: "navigation", ...extra });

/** QR code de um CTA aberto (WhatsApp, ligação ou avaliação). */
export const trackQrOpen = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "qr_code_open", category: "engagement", ...extra });

/** Link de avaliação aberto (clique vindo do WhatsApp/QR). */
export const trackReviewOpen = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "review_link_open", category: "conversion", ...extra });

/** Avaliação com estrelas enviada pelo cliente. */
export const trackReviewSubmit = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "review_submit", category: "conversion", ...extra });

/** Pedido de avaliação disparado no WhatsApp após a OS. */
export const trackReviewRequest = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "review_request_sent", category: "conversion", ...extra });

/** Uso da busca global (Cmd+K) e da página /buscar. */
export const trackSearch = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "search_use", category: "engagement", ...extra });

/** Download de PDF (pré-OS, checklist, tabela) — mede material entregue ao lead. */
export const trackPdfDownload = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "pdf_download", category: "conversion", ...extra });

/**
 * Funil de urgência (banner "atendendo agora", plantão 24h, emergência).
 * `stage` = trigger | view | click, para medir da exibição até a conversão.
 */
export const trackUrgency = (
  stage: "trigger" | "view" | "click",
  extra: Omit<TrackParams, "event"> = {},
) =>
  trackClick({
    event: "urgency_funnel",
    category: stage === "click" ? "conversion" : "engagement",
    label: stage,
    ...extra,
  });

/** Upload de foto/vídeo obrigatório concluído em quiz/wizard. */
export const trackMediaUpload = (extra: Omit<TrackParams, "event"> = {}) =>
  trackClick({ event: "media_upload", category: "engagement", ...extra });

/** Avanço de etapa no quiz/agendador (persistido como wa_funnel_step). */
export const trackQuizStep = (
  step: number | string,
  extra: Omit<TrackParams, "event"> = {},
) =>
  trackClick({
    event: "whatsapp_quiz_step",
    category: "conversion",
    label: `step_${step}`,
    value: typeof step === "number" ? step : undefined,
    ...extra,
  });
