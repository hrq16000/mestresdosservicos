import { Pr as PerformanceObserver } from "../_libs/@sentry/browser+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/webVitals-CI1pQGBg.js
var KEY = "mds_vitals";
var MAX = 500;
var SESSION_KEY = "mds_vitals_session";
function getSessionId() {
	try {
		let id = sessionStorage.getItem(SESSION_KEY);
		if (!id) {
			id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
			sessionStorage.setItem(SESSION_KEY, id);
		}
		return id;
	} catch {
		return "anon";
	}
}
async function sendToSupabase(rec) {
	try {
		const { supabase } = await import("./client-BTWyry7t.mjs").then((n) => n.t).then((n) => n.t);
		await supabase.from("web_vitals").insert({
			route: rec.route.slice(0, 300),
			metric: rec.metric,
			value: rec.value,
			rating: rec.rating,
			session_id: getSessionId(),
			user_agent: navigator.userAgent.slice(0, 300)
		});
	} catch {}
}
var LCP_NI = 2500;
var LCP_POOR = 4e3;
var CLS_NI = .1;
var CLS_POOR = .25;
function rate(metric, v) {
	if (metric === "LCP") return v <= LCP_NI ? "good" : v <= LCP_POOR ? "needs-improvement" : "poor";
	return v <= CLS_NI ? "good" : v <= CLS_POOR ? "needs-improvement" : "poor";
}
function persist(rec) {
	try {
		const raw = localStorage.getItem(KEY);
		const arr = raw ? JSON.parse(raw) : [];
		arr.push(rec);
		const trimmed = arr.length > MAX ? arr.slice(arr.length - MAX) : arr;
		localStorage.setItem(KEY, JSON.stringify(trimmed));
	} catch {}
	if (rec.rating !== "good") console.warn(`[web-vitals] ${rec.metric} ${rec.value.toFixed(3)} (${rec.rating}) em ${rec.route}`);
	sendToSupabase(rec);
}
function getVitals() {
	try {
		const raw = localStorage.getItem(KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function clearVitals() {
	try {
		localStorage.removeItem(KEY);
	} catch {}
}
var started = false;
/** Inicia coleta global. Idempotente. */
function initWebVitals() {
	if (started || typeof window === "undefined") return;
	if (typeof PerformanceObserver === "undefined") return;
	started = true;
	const route = () => window.location.pathname;
	let lastLCP = 0;
	try {
		new PerformanceObserver((list) => {
			const entries = list.getEntries();
			const last = entries[entries.length - 1];
			if (last) lastLCP = last.startTime;
		}).observe({
			type: "largest-contentful-paint",
			buffered: true
		});
	} catch {}
	let cls = 0;
	try {
		new PerformanceObserver((list) => {
			for (const e of list.getEntries()) if (!e.hadRecentInput) cls += e.value;
		}).observe({
			type: "layout-shift",
			buffered: true
		});
	} catch {}
	const flush = () => {
		if (lastLCP > 0) {
			persist({
				route: route(),
				metric: "LCP",
				value: Math.round(lastLCP),
				rating: rate("LCP", lastLCP),
				ts: Date.now()
			});
			lastLCP = 0;
		}
		if (cls > 0) {
			persist({
				route: route(),
				metric: "CLS",
				value: +cls.toFixed(3),
				rating: rate("CLS", cls),
				ts: Date.now()
			});
			cls = 0;
		}
	};
	let currentPath = route();
	const checkRoute = () => {
		const p = route();
		if (p !== currentPath) {
			flush();
			currentPath = p;
		}
	};
	window.addEventListener("popstate", checkRoute);
	for (const m of ["pushState", "replaceState"]) {
		const orig = history[m];
		history[m] = function(...args) {
			const r = orig.apply(this, args);
			setTimeout(checkRoute, 0);
			return r;
		};
	}
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") flush();
	});
	window.addEventListener("pagehide", flush);
}
//#endregion
export { getVitals as n, initWebVitals as r, clearVitals as t };
