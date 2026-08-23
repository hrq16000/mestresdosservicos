import { n as supabase } from "./client-BTWyry7t.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/track-BM69EJCD.js
var LAST_KEY = "mds_utm_last";
var FIRST_KEY = "mds_utm_first";
var UTM_KEYS = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_term",
	"utm_content",
	"gclid"
];
var read = (key) => {
	try {
		const raw = localStorage.getItem(key);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
};
var write = (key, data) => {
	try {
		localStorage.setItem(key, JSON.stringify(data));
	} catch {}
};
/** Lê os UTMs da URL atual (vazio se não houver nenhum). */
function readUtmsFromUrl(search = typeof window !== "undefined" ? window.location.search : "") {
	const out = {};
	try {
		const params = new URLSearchParams(search);
		for (const k of UTM_KEYS) {
			const v = params.get(k);
			if (v) out[k] = v.slice(0, 120);
		}
	} catch {}
	return out;
}
/**
* Deve ser chamado no boot do app (e em cada troca de rota).
* Persiste first-touch e last-touch quando a URL trouxer campanha.
*/
function captureUtms() {
	if (typeof window === "undefined") return {};
	const fromUrl = readUtmsFromUrl();
	if (!(Object.keys(fromUrl).length > 0)) return read(LAST_KEY);
	const enriched = {
		...fromUrl,
		referrer: document.referrer ? document.referrer.slice(0, 200) : void 0,
		landing_page: window.location.pathname,
		captured_at: Date.now()
	};
	write(LAST_KEY, enriched);
	if (Object.keys(read(FIRST_KEY)).length === 0) write(FIRST_KEY, enriched);
	return enriched;
}
/** UTMs persistidos (last-touch) + first-touch achatado para os eventos. */
function getUtms() {
	if (typeof window === "undefined") return {};
	const last = read(LAST_KEY);
	const first = read(FIRST_KEY);
	return {
		...last,
		first_utm_source: first.utm_source,
		first_utm_medium: first.utm_medium,
		first_utm_campaign: first.utm_campaign
	};
}
/**
* Anexa os UTMs persistidos a uma URL de saída (wa.me, tel:, QR code),
* sem sobrescrever parâmetros já presentes no link.
*/
function appendUtms(url) {
	try {
		if (!url || url.startsWith("tel:") || url.startsWith("mailto:")) return url;
		const u = new URL(url, typeof window !== "undefined" ? window.location.origin : "https://www.mestredosservicos.com.br");
		const utms = read(LAST_KEY);
		for (const k of UTM_KEYS) {
			const v = utms[k];
			if (v && !u.searchParams.has(k)) u.searchParams.set(k, v);
		}
		return u.toString();
	} catch {
		return url;
	}
}
var FUNNEL_STAGE = {
	wa_funnel_open: "open",
	wa_funnel_step: "step",
	wa_funnel_submit: "submit",
	wa_click: "click"
};
var SESSION_KEY = "mds_funnel_session";
var sessionId = () => {
	try {
		const cached = sessionStorage.getItem(SESSION_KEY);
		if (cached) return cached;
		const id = `f_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
		sessionStorage.setItem(SESSION_KEY, id);
		return id;
	} catch {
		return "anon";
	}
};
/** Dedupe em memória: mesma ação não pode gerar múltiplos registros. */
var recent = /* @__PURE__ */ new Map();
var DEDUPE_MS = 1200;
var isDuplicate = (key) => {
	const now = Date.now();
	for (const [k, t] of recent) if (now - t > 1e4) recent.delete(k);
	const prev = recent.get(key);
	if (prev && now - prev < DEDUPE_MS) return true;
	recent.set(key, now);
	return false;
};
var persistFunnelEvent = (input) => {
	try {
		if (typeof window === "undefined") return;
		const path = window.location.pathname;
		if (isDuplicate(`${input.eventType}|${path}|${input.ctaLocation ?? ""}|${input.metadata?.step ?? ""}`)) return;
		const utms = getUtms();
		supabase.from("click_events").insert([{
			path,
			event_type: input.eventType,
			funnel_stage: FUNNEL_STAGE[input.eventType],
			cta_location: input.ctaLocation ?? null,
			viewport_bucket: input.viewportBucket ?? null,
			attribution_channel: input.attributionChannel ?? null,
			utm_source: utms.utm_source ?? null,
			utm_medium: utms.utm_medium ?? null,
			utm_campaign: utms.utm_campaign ?? null,
			service: input.service ?? null,
			equipment_type: input.equipmentType ?? null,
			city: input.city ?? null,
			neighborhood: input.neighborhood ?? null,
			session_id: sessionId(),
			metadata: JSON.parse(JSON.stringify(input.metadata ?? {}))
		}]).then(void 0, () => {});
	} catch {}
};
/** Mapa evento GA4 → evento persistido em `click_events` (allowlist fechada). */
var FUNNEL_MAP = {
	whatsapp_quiz_open: "wa_funnel_open",
	whatsapp_quiz_step: "wa_funnel_step",
	whatsapp_quiz_step_skipped: "wa_funnel_step",
	whatsapp_quiz_submit: "wa_funnel_submit",
	whatsapp_click: "wa_click",
	phone_click: "wa_click"
};
/**
* Nomes canônicos de conversão no GA4. Mantemos os eventos legados
* (`whatsapp_click` / `phone_click`) para não quebrar relatórios antigos e
* espelhamos cada disparo com o nome novo usado nas conversões do GA4.
*/
var GA4_ALIAS = {
	whatsapp_click: "click_whatsapp",
	phone_click: "click_call"
};
function trackClick(params) {
	try {
		if (typeof window === "undefined") return;
		const consent = (typeof localStorage !== "undefined" ? localStorage.getItem("mds_consent") : null) === "granted";
		const isEssential = params.event === "whatsapp_quiz_submit";
		if (!consent && !isEssential) return;
		const slug = (v) => (v ?? "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
		const origin = params.surface ?? params.placement ?? "site";
		const utm_term = slug(params.service) || "geral";
		const utm_content = [slug(origin) || "site", slug(params.neighborhood) || "sem-bairro"].join("__");
		const persisted = Object.fromEntries(Object.entries(getUtms()).filter(([, v]) => v !== void 0 && v !== null && v !== ""));
		const w = window.innerWidth || 0;
		const viewportBucket = w <= 375 ? "360" : w <= 400 ? "390" : w <= 480 ? "430" : w < 1024 ? "tablet" : "desktop";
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
				const qs = new URLSearchParams(window.location.search);
				const medium = (getUtms().utm_medium || qs.get("utm_medium") || "").toLowerCase();
				if (qs.get("gclid") || qs.get("wbraid") || qs.get("gbraid")) return "google_ads";
				if (/cpc|ppc|paid/.test(medium)) return "paid";
				const isLocalRoute = /^\/(curitiba|sao-jose-dos-pinhais|pinhais|colombo|araucaria|campo-largo|piraquara|tecnicos|bairros-atendidos|cidades-atendidas|areas-atendidas)/.test(window.location.pathname);
				if (trafficOrigin === "google" || trafficOrigin === "bing") return isLocalRoute ? "seo_local" : "seo_organico";
				return isLocalRoute ? "local_direto" : trafficOrigin;
			})(),
			...persisted,
			page_path: window.location.pathname,
			timestamp: Date.now()
		};
		window.dataLayer = window.dataLayer || [];
		window.dataLayer.push(payload);
		if (typeof window.gtag === "function") window.gtag("event", params.event, payload);
		const alias = GA4_ALIAS[params.event];
		if (alias) {
			const aliasPayload = {
				...payload,
				event: alias,
				source_event: params.event
			};
			window.dataLayer.push(aliasPayload);
			if (typeof window.gtag === "function") window.gtag("event", alias, aliasPayload);
		}
		const funnelType = FUNNEL_MAP[params.event];
		if (funnelType) persistFunnelEvent({
			eventType: funnelType,
			ctaLocation: params.placement ?? params.surface,
			viewportBucket,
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
				event: params.event
			}
		});
		try {
			const KEY = "mds_events";
			const raw = localStorage.getItem(KEY);
			const arr = raw ? JSON.parse(raw) : [];
			arr.push(payload);
			const trimmed = arr.length > 1e3 ? arr.slice(arr.length - 1e3) : arr;
			localStorage.setItem(KEY, JSON.stringify(trimmed));
		} catch {}
	} catch {}
}
var trackWhatsApp = (extra = {}) => trackClick({
	event: "whatsapp_click",
	category: "conversion",
	...extra
});
var trackPhone = (extra = {}) => trackClick({
	event: "phone_click",
	category: "conversion",
	...extra
});
var trackQuizOpen = (extra = {}) => trackClick({
	event: "whatsapp_quiz_open",
	category: "conversion",
	...extra
});
var trackQuizSubmit = (extra = {}) => trackClick({
	event: "whatsapp_quiz_submit",
	category: "conversion",
	...extra
});
/** Quiz fast-path acionado: deep link com serviço + cidade + (bairro|equipamento). */
var trackQuizFastPath = (extra = {}) => trackClick({
	event: "whatsapp_quiz_fast_path",
	category: "engagement",
	...extra
});
/** Etapa pulada (ex.: fast-path pula a etapa 2 de urgência/cidade/bairro). */
var trackQuizStepSkipped = (fromStep, toStep, extra = {}) => trackClick({
	event: "whatsapp_quiz_step_skipped",
	category: "engagement",
	label: `from_${fromStep}_to_${toStep}`,
	value: toStep,
	...extra
});
/** URL trazia params incompletos/ inválidos para o fluxo do quiz. */
var trackQuizInvalidParams = (reason, extra = {}) => trackClick({
	event: "whatsapp_quiz_invalid_params",
	category: "engagement",
	label: reason.slice(0, 80),
	...extra
});
var trackCommunity = (extra = {}) => trackClick({
	event: "community_join_click",
	category: "conversion",
	...extra
});
var trackPartner = (extra = {}) => trackClick({
	event: "partner_apply_submit",
	category: "conversion",
	...extra
});
var trackPartnerQuizOpen = (extra = {}) => trackClick({
	event: "partner_quiz_open",
	category: "conversion",
	...extra
});
var trackPartnerQuizStep = (step, extra = {}) => trackClick({
	event: "partner_quiz_step",
	category: "conversion",
	value: step,
	label: `step_${step}`,
	...extra
});
var trackPartnerCommunityClick = (extra = {}) => trackClick({
	event: "partner_community_click",
	category: "conversion",
	...extra
});
var trackLeadSubmit = (extra = {}) => trackClick({
	event: "lead_submit",
	category: "conversion",
	...extra
});
var trackBlogSearch = (query, results) => trackClick({
	event: "blog_search",
	category: "engagement",
	label: query.slice(0, 80),
	value: results
});
var trackBlogFilter = (category) => trackClick({
	event: "blog_filter_category",
	category: "engagement",
	label: category
});
var trackEstimator = (extra = {}) => trackClick({
	event: "tv_estimator_calc",
	category: "engagement",
	...extra
});
/**
* Eventos de localização (GPS aceito, IP, manual, negado).
* Usado para medir taxa de aceite do prompt e qualidade da detecção.
*/
var trackLocation = (outcome, extra = {}) => trackClick({
	event: "location_outcome",
	category: "engagement",
	label: outcome,
	...extra
});
/** Clique nos itens do menu (macro categorias e subcategorias). */
var trackNav = (extra = {}) => trackClick({
	event: "nav_click",
	category: "navigation",
	...extra
});
/** QR code de um CTA aberto (WhatsApp, ligação ou avaliação). */
var trackQrOpen = (extra = {}) => trackClick({
	event: "qr_code_open",
	category: "engagement",
	...extra
});
/** Link de avaliação aberto (clique vindo do WhatsApp/QR). */
var trackReviewOpen = (extra = {}) => trackClick({
	event: "review_link_open",
	category: "conversion",
	...extra
});
/** Avaliação com estrelas enviada pelo cliente. */
var trackReviewSubmit = (extra = {}) => trackClick({
	event: "review_submit",
	category: "conversion",
	...extra
});
/** Pedido de avaliação disparado no WhatsApp após a OS. */
var trackReviewRequest = (extra = {}) => trackClick({
	event: "review_request_sent",
	category: "conversion",
	...extra
});
/** Uso da busca global (Cmd+K) e da página /buscar. */
var trackSearch = (extra = {}) => trackClick({
	event: "search_use",
	category: "engagement",
	...extra
});
/** Download de PDF (pré-OS, checklist, tabela) — mede material entregue ao lead. */
var trackPdfDownload = (extra = {}) => trackClick({
	event: "pdf_download",
	category: "conversion",
	...extra
});
/** Upload de foto/vídeo obrigatório concluído em quiz/wizard. */
var trackMediaUpload = (extra = {}) => trackClick({
	event: "media_upload",
	category: "engagement",
	...extra
});
/** Avanço de etapa no quiz/agendador (persistido como wa_funnel_step). */
var trackQuizStep = (step, extra = {}) => trackClick({
	event: "whatsapp_quiz_step",
	category: "conversion",
	label: `step_${step}`,
	value: typeof step === "number" ? step : void 0,
	...extra
});
//#endregion
export { trackWhatsApp as A, trackQuizStep as C, trackReviewRequest as D, trackReviewOpen as E, trackReviewSubmit as O, trackQuizOpen as S, trackQuizSubmit as T, trackPdfDownload as _, trackBlogSearch as a, trackQuizFastPath as b, trackEstimator as c, trackMediaUpload as d, trackNav as f, trackPartnerQuizStep as g, trackPartnerQuizOpen as h, trackBlogFilter as i, trackSearch as k, trackLeadSubmit as l, trackPartnerCommunityClick as m, captureUtms as n, trackClick as o, trackPartner as p, getUtms as r, trackCommunity as s, appendUtms as t, trackLocation as u, trackPhone as v, trackQuizStepSkipped as w, trackQuizInvalidParams as x, trackQrOpen as y };
