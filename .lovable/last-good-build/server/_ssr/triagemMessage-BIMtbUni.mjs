//#region node_modules/.nitro/vite/services/ssr/assets/triagemMessage-BIMtbUni.js
var KEY = "mds_triagem_draft_v1";
var EMPTY = {
	step: "gate",
	form: {
		nome: "",
		telefone: "",
		equipamento: "",
		defeito: ""
	},
	accept1: false,
	accept2: false,
	accept3: false,
	accept4: false,
	media: [],
	updatedAt: 0
};
/** Lê o rascunho. Descarta se mais antigo que 24h. */
var loadTriagemDraft = () => {
	if (typeof window === "undefined") return EMPTY;
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return EMPTY;
		const parsed = JSON.parse(raw);
		if (!parsed?.updatedAt || Date.now() - parsed.updatedAt > 864e5) {
			window.localStorage.removeItem(KEY);
			return EMPTY;
		}
		if (parsed.step === "ok" || parsed.step === "enviando") return {
			...parsed,
			step: "aceite"
		};
		return {
			...EMPTY,
			...parsed
		};
	} catch {
		return EMPTY;
	}
};
var saveTriagemDraft = (draft) => {
	if (typeof window === "undefined") return;
	try {
		const current = loadTriagemDraft();
		const next = {
			...current,
			...draft,
			form: {
				...current.form,
				...draft.form ?? {}
			},
			updatedAt: Date.now()
		};
		window.localStorage.setItem(KEY, JSON.stringify(next));
	} catch {}
};
var clearTriagemDraft = () => {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(KEY);
	} catch {}
};
/** Heurística para sugerir prazo no WhatsApp. */
var inferPrazo = (equipamento) => {
	const eq = equipamento.toLowerCase();
	if (/(celular|iphone|smartphone|moto |samsung galaxy|xiaomi|redmi)/.test(eq)) return "1 a 3 dias úteis (celular)";
	return "15 a 60 dias úteis (TV, som, placas e demais eletrônicos)";
};
var WHATSAPP_NUMBER = "5541997452053";
var TERMS_VERSION = "triage-v1";
/** Monta a mensagem exata enviada ao WhatsApp na triagem premium. */
var buildTriagemMessage = (input) => {
	const prazo = inferPrazo(input.equipamento || "");
	const mediaBlock = input.media.length ? [
		"",
		"*Mídia anexada:*",
		...input.media.map((m, i) => `${i + 1}. ${m.url}`)
	] : ["", "*Mídia:* enviarei o vídeo na sequência desta conversa."];
	const text = [
		"*Solicitação de Triagem Premium — Mestre dos Serviços*",
		"",
		"💬 *Orçamento via WhatsApp: 100% grátis*",
		"🛠️ *Visita técnica presencial: R$ 99,99 (até 30 min) — abatidos 100% se você aprovar o serviço.*",
		"",
		`*Cliente:* ${input.nome || "—"}`,
		`*Telefone:* ${input.telefone || "—"}`,
		`*Equipamento:* ${input.equipamento || "—"}`,
		`*Defeito relatado:* ${input.defeito || "—"}`,
		`*Prazo previsto:* ${prazo}`,
		...mediaBlock,
		"",
		`*Termos aceitos (v${TERMS_VERSION}):*`,
		"✅ Taxa R$ 90 (bancada) ou R$ 99,99 (visita técnica em até 30 min)",
		"✅ Prazos: 1–3 dias úteis (celular) / 15–60 dias úteis (TV, som, placas)",
		"✅ Termos e Condições de Serviço e Garantia",
		"✅ Orçamento WhatsApp grátis · Visita R$ 99,99 (abatida 100% se fechar)",
		"",
		"*Política comercial:* Orçamento por WhatsApp é 100% gratuito. Visita técnica presencial = R$ 99,99 (até 30 min), abatidos integralmente do orçamento final caso o serviço seja aprovado.",
		"",
		"Aguardo orientação para coleta e início do diagnóstico."
	].join("\n");
	return {
		text,
		url: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
		prazo
	};
};
/** SHA-256 hex via SubtleCrypto (browser/Deno). Fallback: string vazia. */
var hashTriagemPayload = async (text) => {
	try {
		const enc = new TextEncoder().encode(text);
		const buf = await crypto.subtle.digest("SHA-256", enc);
		return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
	} catch {
		return "";
	}
};
//#endregion
export { hashTriagemPayload as a, clearTriagemDraft as i, WHATSAPP_NUMBER as n, loadTriagemDraft as o, buildTriagemMessage as r, saveTriagemDraft as s, TERMS_VERSION as t };
