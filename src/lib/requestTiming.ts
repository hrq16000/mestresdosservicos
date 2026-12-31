/** Client-safe choices shared by the service intake flows; not repair promises. */
export const REQUEST_INTENTS = ["Quero resolver", "Estou pesquisando valores"] as const;
export const RESOLUTION_DEADLINES = ["O mais rápido possível", "Nas próximas 72 horas", "Nas próximas semanas", "Nos próximos meses"] as const;
export const FAST_DIAGNOSIS_NOTICE = "Hoje conseguimos fazer o diagnóstico. A data do reparo é confirmada depois da avaliação.";
export const normalizeDeadline = (value: unknown): string => typeof value === "string" && RESOLUTION_DEADLINES.some(x => x === value) ? value : "";
export const normalizeIntent = (value: unknown): string => typeof value === "string" && REQUEST_INTENTS.some(x => x === value) ? value : "";
export const requestIntentLine = (intent: string): string => normalizeIntent(intent) ? `Objetivo: ${intent}` : "";
