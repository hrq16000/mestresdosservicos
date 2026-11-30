const KEY = "mds_triagem_draft_v1";

export type TriagemStep =
  | "gate"
  | "abandono"
  | "dados"
  | "upload"
  | "aceite"
  | "enviando"
  | "ok";

export interface TriagemMedia {
  url: string;
  path?: string;
  name: string;
  size: number;
  type: string;
}

export interface TriagemDraft {
  step: TriagemStep;
  form: {
    nome: string;
    telefone: string;
    equipamento: string;
    defeito: string;
  };
  accept1: boolean;
  accept2: boolean;
  accept3: boolean;
  accept4: boolean;
  media: TriagemMedia[];
  updatedAt: number;
}

const EMPTY: TriagemDraft = {
  step: "gate",
  form: { nome: "", telefone: "", equipamento: "", defeito: "" },
  accept1: false,
  accept2: false,
  accept3: false,
  accept4: false,
  media: [],
  updatedAt: 0,
};

/** Estado inicial idêntico em SSR e no primeiro render do cliente. */
export const emptyTriagemDraft = (): TriagemDraft => ({
  ...EMPTY,
  form: { ...EMPTY.form },
  media: [],
});

/** Lê o rascunho. Descarta se mais antigo que 24h. */
export const loadTriagemDraft = (): TriagemDraft => {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as TriagemDraft;
    if (!parsed?.updatedAt || Date.now() - parsed.updatedAt > 24 * 60 * 60 * 1000) {
      window.localStorage.removeItem(KEY);
      return EMPTY;
    }
    // Nunca retomar nos estados finais: força reinício controlado.
    if (parsed.step === "ok" || parsed.step === "enviando") {
      return { ...parsed, step: "aceite" };
    }
    return { ...EMPTY, ...parsed };
  } catch {
    return EMPTY;
  }
};

export const saveTriagemDraft = (draft: Partial<TriagemDraft>) => {
  if (typeof window === "undefined") return;
  try {
    const current = loadTriagemDraft();
    const next: TriagemDraft = {
      ...current,
      ...draft,
      form: { ...current.form, ...(draft.form ?? {}) },
      updatedAt: Date.now(),
    };
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage cheio: ignora */
  }
};

export const clearTriagemDraft = () => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* noop */
  }
};

/** Heurística para sugerir prazo no WhatsApp. */
export const inferPrazo = (equipamento: string): string => {
  const eq = equipamento.toLowerCase();
  const celular = /(celular|iphone|smartphone|moto |samsung galaxy|xiaomi|redmi)/.test(eq);
  if (celular) return "1 a 3 dias úteis (celular)";
  return "15 a 60 dias úteis (TV, som, placas e demais eletrônicos)";
};