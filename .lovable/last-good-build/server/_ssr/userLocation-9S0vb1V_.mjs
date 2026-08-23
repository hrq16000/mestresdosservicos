import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/userLocation-9S0vb1V_.js
var userLocation_9S0vb1V__exports = /* @__PURE__ */ __exportAll({
	a: () => getSessionId,
	c: () => userLocation_exports,
	i: () => getGeoPermissionState,
	n: () => detectByGPSDetailed,
	o: () => getUserLocation,
	r: () => detectByIP,
	s: () => setUserLocation,
	t: () => detectByGPS
});
var userLocation_exports = /* @__PURE__ */ __exportAll$1({
	detectByGPS: () => detectByGPS,
	detectByGPSDetailed: () => detectByGPSDetailed,
	detectByIP: () => detectByIP,
	getCachedReverseGeocode: () => getCachedReverseGeocode,
	getGeoPermissionState: () => getGeoPermissionState,
	getSessionId: () => getSessionId,
	getUserLocation: () => getUserLocation,
	setCachedReverseGeocode: () => setCachedReverseGeocode,
	setUserLocation: () => setUserLocation
});
var KEY = "mds_user_location_v1";
var SESSION_KEY = "mds_session_id_v1";
var REVERSE_CACHE_KEY = "mds_reverse_geocode_cache_v1";
var REVERSE_CACHE_TTL_MS = 864e5;
var REVERSE_CACHE_MAX = 30;
/**
* Consulta silenciosa do estado da permissão de geolocalização, sem disparar prompt.
* Retorna null quando a Permissions API não está disponível (alguns navegadores).
*/
var getGeoPermissionState = async () => {
	try {
		if (typeof navigator === "undefined" || !("permissions" in navigator)) return null;
		return (await navigator.permissions.query({ name: "geolocation" }))?.state ?? null;
	} catch {
		return null;
	}
};
/**
* Cache local de reverse-geocode para evitar refazer chamadas ao Nominatim
* quando o usuário volta atrás, troca a cidade ou reabre o quiz.
* Chave: lat,lon arredondado a 4 casas (~11m). Mantém apenas REVERSE_CACHE_MAX
* entradas (FIFO) e TTL de 24h.
*/
var reverseKey = (lat, lon) => `${lat.toFixed(4)},${lon.toFixed(4)}`;
var getCachedReverseGeocode = (lat, lon) => {
	try {
		const raw = localStorage.getItem(REVERSE_CACHE_KEY);
		if (!raw) return null;
		const hit = JSON.parse(raw)[reverseKey(lat, lon)];
		if (!hit) return null;
		if (Date.now() - hit.t > REVERSE_CACHE_TTL_MS) return null;
		return hit.v;
	} catch {
		return null;
	}
};
var setCachedReverseGeocode = (lat, lon, v) => {
	try {
		const raw = localStorage.getItem(REVERSE_CACHE_KEY);
		const obj = raw ? JSON.parse(raw) : {};
		obj[reverseKey(lat, lon)] = {
			v,
			t: Date.now()
		};
		const entries = Object.entries(obj);
		if (entries.length > REVERSE_CACHE_MAX) {
			entries.sort((a, b) => a[1].t - b[1].t);
			const trimmed = entries.slice(entries.length - REVERSE_CACHE_MAX);
			const next = {};
			for (const [k, val] of trimmed) next[k] = val;
			localStorage.setItem(REVERSE_CACHE_KEY, JSON.stringify(next));
		} else localStorage.setItem(REVERSE_CACHE_KEY, JSON.stringify(obj));
	} catch {}
};
var getSessionId = () => {
	try {
		let s = localStorage.getItem(SESSION_KEY);
		if (!s) {
			s = (crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)) + "-" + Date.now().toString(36);
			localStorage.setItem(SESSION_KEY, s);
		}
		return s;
	} catch {
		return "anon";
	}
};
var getUserLocation = () => {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
};
var setUserLocation = (loc) => {
	const full = {
		...loc,
		updatedAt: Date.now()
	};
	try {
		localStorage.setItem(KEY, JSON.stringify(full));
		window.dispatchEvent(new CustomEvent("mds-location-change", { detail: full }));
	} catch {}
	return full;
};
var IP_PROVIDERS = [
	{
		name: "ipwho.is",
		url: "https://ipwho.is/?fields=success,city,region,country",
		parse: (d) => d?.success === false ? null : {
			city: d?.city,
			region: d?.region,
			country: d?.country
		}
	},
	{
		name: "geojs.io",
		url: "https://get.geojs.io/v1/ip/geo.json",
		parse: (d) => ({
			city: d?.city,
			region: d?.region,
			country: d?.country_name || d?.country
		})
	},
	{
		name: "ipapi.co",
		url: "https://ipapi.co/json/",
		parse: (d) => ({
			city: d?.city,
			region: d?.region,
			country: d?.country_name
		})
	}
];
var detectByIP = async () => {
	for (const p of IP_PROVIDERS) try {
		const ctrl = new AbortController();
		const t = setTimeout(() => ctrl.abort(), 4e3);
		const res = await fetch(p.url, {
			cache: "no-store",
			signal: ctrl.signal
		});
		clearTimeout(t);
		if (!res.ok) continue;
		const data = await res.json();
		const parsed = p.parse(data);
		if (!parsed?.city) continue;
		return setUserLocation({
			city: String(parsed.city),
			neighborhood: void 0,
			region: parsed.region,
			country: parsed.country,
			provider: p.name,
			source: "ip"
		});
	} catch {}
	return null;
};
var detectByGPS = () => detectByGPSDetailed().then((r) => r.loc);
/**
* Versão detalhada do detectByGPS — devolve também o motivo da falha
* (`denied`, `timeout`, `unavailable`, `unsupported`) para que a UI
* possa decidir entre cair silenciosamente para IP ou mostrar mensagem.
*/
var detectByGPSDetailed = () => new Promise((resolve) => {
	if (typeof navigator === "undefined" || !navigator.geolocation) {
		resolve({
			loc: null,
			error: "unsupported"
		});
		return;
	}
	navigator.geolocation.getCurrentPosition(async (pos) => {
		try {
			const { latitude, longitude } = pos.coords;
			const cached = getCachedReverseGeocode(latitude, longitude);
			if (cached) return resolve({ loc: setUserLocation({
				city: cached.city || "",
				neighborhood: cached.neighborhood,
				provider: "nominatim-cache",
				source: "gps"
			}) });
			const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=pt-BR&zoom=16`;
			const res = await fetch(url, { headers: { Accept: "application/json" } });
			if (!res.ok) return resolve({
				loc: null,
				error: "other"
			});
			const a = (await res.json())?.address || {};
			const city = a.city || a.town || a.village || a.municipality || a.county || "";
			const neighborhood = a.suburb || a.neighbourhood || a.quarter || a.city_district || "";
			if (!city && !neighborhood) return resolve({
				loc: null,
				error: "other"
			});
			setCachedReverseGeocode(latitude, longitude, {
				city,
				neighborhood: neighborhood || void 0
			});
			resolve({ loc: setUserLocation({
				city: city || "",
				neighborhood: neighborhood || void 0,
				provider: "nominatim",
				source: "gps"
			}) });
		} catch {
			resolve({
				loc: null,
				error: "other"
			});
		}
	}, (err) => {
		resolve({
			loc: null,
			error: err?.code === 1 ? "denied" : err?.code === 2 ? "unavailable" : err?.code === 3 ? "timeout" : "other"
		});
	}, {
		enableHighAccuracy: false,
		timeout: 8e3,
		maximumAge: 6e4
	});
});
//#endregion
export { getSessionId as a, userLocation_9S0vb1V__exports as c, getGeoPermissionState as i, detectByGPSDetailed as n, getUserLocation as o, detectByIP as r, setUserLocation as s, detectByGPS as t };
