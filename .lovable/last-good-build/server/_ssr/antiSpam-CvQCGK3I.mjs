//#region node_modules/.nitro/vite/services/ssr/assets/antiSpam-CvQCGK3I.js
/**
* Util simples anti-spam para formulários e CTAs do WhatsApp:
*  - Honeypot: campo escondido que bots preenchem; humanos não.
*  - Rate-limit por escopo via localStorage (com fallback memória).
*  - Tempo mínimo desde montagem (bots costumam enviar < 1.5s).
*/
var memStore = /* @__PURE__ */ new Map();
function now() {
	return Date.now();
}
function read(key) {
	try {
		const v = localStorage.getItem(key);
		if (v) return Number(v) || 0;
	} catch {}
	return memStore.get(key) ?? 0;
}
function write(key, value) {
	try {
		localStorage.setItem(key, String(value));
	} catch {}
	memStore.set(key, value);
}
/** Retorna ms restantes ou 0 se já pode enviar. */
function checkRateLimit(scope, intervalMs = 1e4) {
	const remaining = read(`as_rl_${scope}`) + intervalMs - now();
	return remaining > 0 ? remaining : 0;
}
function markRateLimit(scope) {
	write(`as_rl_${scope}`, now());
}
/**
* Valida tentativa: honeypot vazio + tempo mínimo + rate limit ok.
* Retorna { ok, reason } — não revele o motivo ao usuário (apenas use ok).
*/
function validateAttempt(opts) {
	if (opts.honeypot && opts.honeypot.trim().length > 0) return {
		ok: false,
		reason: "honeypot"
	};
	const minElapsed = opts.minElapsedMs ?? 1500;
	if (now() - opts.mountedAt < minElapsed) return {
		ok: false,
		reason: "too_fast"
	};
	const wait = checkRateLimit(opts.scope, opts.intervalMs ?? 1e4);
	if (wait > 0) return {
		ok: false,
		reason: "rate_limited",
		waitMs: wait
	};
	return { ok: true };
}
/** Estilo inline para inputs honeypot — fora da viewport e não-tabuláveis. */
var honeypotStyle = {
	position: "absolute",
	left: "-10000px",
	top: "auto",
	width: "1px",
	height: "1px",
	overflow: "hidden",
	opacity: 0,
	pointerEvents: "none"
};
//#endregion
export { markRateLimit as n, validateAttempt as r, honeypotStyle as t };
