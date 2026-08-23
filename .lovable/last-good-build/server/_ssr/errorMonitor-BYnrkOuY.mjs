import { n as supabase } from "./client-BTWyry7t.mjs";
import { t as invokeFunction } from "./invokeFunction-Dx1VqJ4V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/errorMonitor-BYnrkOuY.js
/**
* Monitoramento leve de erros do frontend.
* - Persiste últimas N ocorrências em localStorage (consultável no /admin).
* - Encaminha para console.error.
* - Envia best-effort para a edge function notify-admin quando disponível
*   (silenciosamente ignora falhas para não criar loops).
* - Detecta "tela branca" pós-mount após 4s sem nodes renderizados no #root.
*/
var STORAGE_KEY = "mds:frontend-errors";
var notified = false;
var cachedUser = null;
var ESCALATION_THRESHOLD = 3;
var ESCALATION_WINDOW_MS = 3e5;
var ALERT_COOLDOWN_MS = 18e5;
var recentByType = /* @__PURE__ */ new Map();
var lastAlertByType = /* @__PURE__ */ new Map();
function shouldEscalate(type) {
	const now = Date.now();
	const arr = (recentByType.get(type) ?? []).filter((t) => now - t < ESCALATION_WINDOW_MS);
	arr.push(now);
	recentByType.set(type, arr);
	if (arr.length < ESCALATION_THRESHOLD) return false;
	if (now - (lastAlertByType.get(type) ?? 0) < ALERT_COOLDOWN_MS) return false;
	lastAlertByType.set(type, now);
	return true;
}
var RELEASE = typeof import.meta !== "undefined" && "202608230617" || "dev";
var CRITICAL_TYPES = [
	"render",
	"blank-screen",
	"chunk-load"
];
function collectDevice() {
	if (typeof window === "undefined") return void 0;
	const nav = navigator;
	return {
		platform: nav.platform,
		viewport: `${window.innerWidth}x${window.innerHeight}`,
		dpr: window.devicePixelRatio,
		online: nav.onLine,
		connection: nav.connection?.effectiveType
	};
}
function collectPrefs() {
	if (typeof window === "undefined") return void 0;
	return {
		lang: navigator.language,
		timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
		reducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
		colorScheme: window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"
	};
}
async function refreshCachedUser() {
	try {
		const { data } = await supabase.auth.getUser();
		if (data?.user) cachedUser = {
			id: data.user.id,
			email: data.user.email ?? null
		};
		else cachedUser = null;
	} catch {}
}
function readRecords() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function writeRecords(records) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(-25)));
	} catch {}
}
function getFrontendErrors() {
	return readRecords();
}
function clearFrontendErrors() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(STORAGE_KEY);
	} catch {}
}
function logFrontendError(partial) {
	const record = {
		timestamp: partial.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(),
		userAgent: partial.userAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : ""),
		type: partial.type,
		message: partial.message?.slice(0, 1e3) ?? "unknown",
		stack: partial.stack?.slice(0, 4e3),
		componentStack: partial.componentStack?.slice(0, 4e3),
		url: partial.url,
		release: partial.release ?? RELEASE,
		route: partial.route ?? (typeof window !== "undefined" ? window.location.pathname + window.location.search : ""),
		userId: partial.userId ?? cachedUser?.id ?? null,
		userEmail: partial.userEmail ?? cachedUser?.email ?? null,
		device: partial.device ?? collectDevice(),
		prefs: partial.prefs ?? collectPrefs()
	};
	console.error("[frontend-error]", record);
	const records = readRecords();
	records.push(record);
	writeRecords(records);
	try {
		const w = window;
		if (w.Sentry?.captureMessage) w.Sentry.captureMessage(`[${record.type}] ${record.message}`, {
			level: CRITICAL_TYPES.includes(record.type) ? "error" : "warning",
			tags: {
				release: record.release,
				route: record.route
			},
			extra: record
		});
	} catch {}
	sendToBackend(record);
}
async function sendToBackend(record) {
	try {
		const escalate = CRITICAL_TYPES.includes(record.type) && shouldEscalate(record.type);
		await invokeFunction("notify-admin", { body: {
			type: "frontend_error",
			kind: "frontend_error",
			alertEmail: escalate,
			alertWhatsApp: escalate,
			escalation: escalate ? {
				threshold: ESCALATION_THRESHOLD,
				windowMinutes: ESCALATION_WINDOW_MS / 6e4,
				occurrences: recentByType.get(record.type)?.length ?? 1
			} : void 0,
			record
		} });
	} catch {}
}
/**
* Inicializa listeners globais. Idempotente.
*/
function initErrorMonitor() {
	if (typeof window === "undefined") return;
	if (window.__mdsErrorMonitor) return;
	window.__mdsErrorMonitor = true;
	refreshCachedUser();
	supabase.auth.onAuthStateChange(() => {
		refreshCachedUser();
	});
	window.addEventListener("error", (event) => {
		const message = event.message || "window error";
		logFrontendError({
			type: /Loading chunk|ChunkLoadError|dynamically imported module/i.test(message) ? "chunk-load" : "window",
			message,
			stack: event.error?.stack,
			url: window.location.href
		});
	});
	window.addEventListener("unhandledrejection", (event) => {
		const reason = event.reason;
		let message = "unhandled rejection";
		let stack;
		if (reason instanceof Error) {
			message = reason.message;
			stack = reason.stack;
		} else if (typeof reason === "string") message = reason;
		else try {
			message = JSON.stringify(reason);
		} catch {}
		logFrontendError({
			type: "promise",
			message,
			stack,
			url: window.location.href
		});
	});
	const checkBlank = () => {
		if (notified) return;
		const root = document.getElementById("root");
		if (!root || root.childElementCount === 0) {
			notified = true;
			logFrontendError({
				type: "blank-screen",
				message: "Root vazio após 4s — possível tela branca",
				url: window.location.href
			});
		}
	};
	window.setTimeout(checkBlank, 4e3);
}
//#endregion
export { logFrontendError as i, getFrontendErrors as n, initErrorMonitor as r, clearFrontendErrors as t };
