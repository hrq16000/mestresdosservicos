//#region node_modules/.nitro/vite/services/ssr/assets/addressHistory-BhfQCez5.js
/**
* Histórico local de endereços usados nos quizzes (WhatsAppQuizDialog + OrcamentoQuiz).
* Persiste rua/número, complemento, bairro e cidade no localStorage para alimentar
* datalists/autocomplete e auto-sugerir complemento quando a rua já foi usada antes.
*
* Sem PII enviada a backend — fica somente no navegador do usuário.
*/
var KEY = "mds:addressHistory:v1";
var MAX = 8;
var LAST_KEY = "mds:lastConfirmedAddress:v1";
function safeRead() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return [];
		const arr = JSON.parse(raw);
		return Array.isArray(arr) ? arr : [];
	} catch {
		return [];
	}
}
function safeWrite(list) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
	} catch {}
}
var norm = (s) => (s || "").trim().toLowerCase();
function getAddressHistory() {
	return safeRead().sort((a, b) => b.updatedAt - a.updatedAt);
}
function getNeighborhoodHistory(city) {
	const all = getAddressHistory();
	const filtered = city ? all.filter((e) => norm(e.city) === norm(city)) : all;
	return Array.from(new Set(filtered.map((e) => e.neighborhood).filter(Boolean)));
}
function getAddressLineHistory(city) {
	const all = getAddressHistory();
	const filtered = city ? all.filter((e) => norm(e.city) === norm(city)) : all;
	return Array.from(new Set(filtered.map((e) => e.address).filter(Boolean)));
}
/**
* Procura complemento previamente usado para uma combinação rua+cidade.
* Útil para auto-preencher "apto 402" quando o usuário digita a mesma rua.
*/
function suggestComplementFor(address, city) {
	const a = norm(address);
	if (!a) return void 0;
	return getAddressHistory().find((e) => norm(e.address) === a && (!city || norm(e.city) === norm(city)) && e.complement)?.complement;
}
/**
* Salva ou atualiza uma entrada. Deduplica por (cidade + endereço).
*/
function saveAddressEntry(entry) {
	const clean = {
		city: entry.city?.trim() || void 0,
		neighborhood: entry.neighborhood?.trim() || void 0,
		address: entry.address?.trim() || void 0,
		complement: entry.complement?.trim() || void 0,
		updatedAt: Date.now()
	};
	if (!clean.address && !(clean.city && clean.neighborhood)) return;
	const list = safeRead();
	const idx = list.findIndex((e) => norm(e.city) === norm(clean.city) && norm(e.address) === norm(clean.address));
	if (idx >= 0) list[idx] = {
		...list[idx],
		...clean
	};
	else list.unshift(clean);
	safeWrite(list.sort((a, b) => b.updatedAt - a.updatedAt));
}
function getLastConfirmedAddress() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(LAST_KEY);
		if (!raw) return null;
		const obj = JSON.parse(raw);
		if (!obj || typeof obj !== "object") return null;
		return obj;
	} catch {
		return null;
	}
}
function setLastConfirmedAddress(v) {
	if (typeof window === "undefined") return;
	const clean = {
		city: v.city?.trim() || void 0,
		neighborhood: v.neighborhood?.trim() || void 0,
		updatedAt: Date.now()
	};
	if (!clean.city && !clean.neighborhood) return;
	try {
		window.localStorage.setItem(LAST_KEY, JSON.stringify(clean));
	} catch {}
}
//#endregion
export { setLastConfirmedAddress as a, saveAddressEntry as i, getLastConfirmedAddress as n, suggestComplementFor as o, getNeighborhoodHistory as r, getAddressLineHistory as t };
