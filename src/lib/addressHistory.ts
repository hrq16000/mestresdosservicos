/**
 * Histórico local de endereços usados nos quizzes (WhatsAppQuizDialog + OrcamentoQuiz).
 * Persiste rua/número, complemento, bairro e cidade no localStorage para alimentar
 * datalists/autocomplete e auto-sugerir complemento quando a rua já foi usada antes.
 *
 * Sem PII enviada a backend — fica somente no navegador do usuário.
 */

const KEY = "mds:addressHistory:v1";
const MAX = 8;
const LAST_KEY = "mds:lastConfirmedAddress:v1";

export type AddressEntry = {
  city?: string;
  neighborhood?: string;
  address?: string;       // rua + número
  complement?: string;    // apto/bloco/referência
  updatedAt: number;
};

function safeRead(): AddressEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? (arr as AddressEntry[]) : [];
  } catch {
    return [];
  }
}

function safeWrite(list: AddressEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
  } catch {
    /* quota cheio — ignora */
  }
}

const norm = (s?: string) => (s || "").trim().toLowerCase();

export function getAddressHistory(): AddressEntry[] {
  return safeRead().sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getNeighborhoodHistory(city?: string): string[] {
  const all = getAddressHistory();
  const filtered = city ? all.filter((e) => norm(e.city) === norm(city)) : all;
  return Array.from(new Set(filtered.map((e) => e.neighborhood).filter(Boolean) as string[]));
}

export function getAddressLineHistory(city?: string): string[] {
  const all = getAddressHistory();
  const filtered = city ? all.filter((e) => norm(e.city) === norm(city)) : all;
  return Array.from(new Set(filtered.map((e) => e.address).filter(Boolean) as string[]));
}

export function getCityHistory(): string[] {
  return Array.from(new Set(getAddressHistory().map((e) => e.city).filter(Boolean) as string[]));
}

/**
 * Procura complemento previamente usado para uma combinação rua+cidade.
 * Útil para auto-preencher "apto 402" quando o usuário digita a mesma rua.
 */
export function suggestComplementFor(address?: string, city?: string): string | undefined {
  const a = norm(address);
  if (!a) return undefined;
  const all = getAddressHistory();
  const match = all.find(
    (e) => norm(e.address) === a && (!city || norm(e.city) === norm(city)) && e.complement
  );
  return match?.complement;
}

/**
 * Salva ou atualiza uma entrada. Deduplica por (cidade + endereço).
 */
export function saveAddressEntry(entry: Omit<AddressEntry, "updatedAt">) {
  const clean: AddressEntry = {
    city: entry.city?.trim() || undefined,
    neighborhood: entry.neighborhood?.trim() || undefined,
    address: entry.address?.trim() || undefined,
    complement: entry.complement?.trim() || undefined,
    updatedAt: Date.now(),
  };
  // só persiste se houver pelo menos cidade+bairro OU endereço
  if (!clean.address && !(clean.city && clean.neighborhood)) return;
  const list = safeRead();
  const idx = list.findIndex(
    (e) => norm(e.city) === norm(clean.city) && norm(e.address) === norm(clean.address)
  );
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...clean };
  } else {
    list.unshift(clean);
  }
  safeWrite(list.sort((a, b) => b.updatedAt - a.updatedAt));
}

export function clearAddressHistory() {
  if (typeof window === "undefined") return;
  try { window.localStorage.removeItem(KEY); } catch { /* noop */ }
}

/**
 * Última cidade/bairro confirmados pelo usuário (checkbox "endereço correto").
 * Usado para pré-preencher o quiz numa visita futura, mesmo se o GPS/IP falharem.
 */
export type LastConfirmedAddress = {
  city?: string;
  neighborhood?: string;
  updatedAt: number;
};

export function getLastConfirmedAddress(): LastConfirmedAddress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LAST_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== "object") return null;
    return obj as LastConfirmedAddress;
  } catch {
    return null;
  }
}

export function setLastConfirmedAddress(v: Omit<LastConfirmedAddress, "updatedAt">) {
  if (typeof window === "undefined") return;
  const clean: LastConfirmedAddress = {
    city: v.city?.trim() || undefined,
    neighborhood: v.neighborhood?.trim() || undefined,
    updatedAt: Date.now(),
  };
  if (!clean.city && !clean.neighborhood) return;
  try { window.localStorage.setItem(LAST_KEY, JSON.stringify(clean)); } catch { /* noop */ }
}