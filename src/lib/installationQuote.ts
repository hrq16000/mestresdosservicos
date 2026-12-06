/** Tabela de mão de obra para fixações do Mestre dos Serviços.
 * Valores confirmados pelo proprietário em 05/12/2026. Não é orçamento final.
 * Não combina cobrança por furo com cobrança por tempo.
 */
export const INSTALLATION_PRICING = {
  version: "mds-fixacoes-2026-12-05-v1",
  masonryHoleCents: 2000,
  timeBlockMinutes: 20,
  timeBlockCents: 10000,
  suggestedHoles: { rod: 4, smallPicture: 1, largePicture: 2 },
} as const;

export type InstallationItem = keyof typeof INSTALLATION_PRICING.suggestedHoles;
export type InstallationSurface = "masonry" | "concrete" | "drywall" | "other" | "unknown";
export type InstallationLine = {
  item: InstallationItem;
  quantity: number;
  /** Confirmed holes per item; defaults are suggestions, not verified facts. */
  holesPerItem?: number;
};
export type InstallationRequest =
  | { mode: "holes"; surface: InstallationSurface; items: InstallationLine[]; extraHoles?: number }
  | { mode: "time"; minutes: number };
export type InstallationEstimate =
  | { status: "estimate"; mode: "holes"; cents: number; holes: number; version: string }
  | { status: "estimate"; mode: "time"; cents: number; minutes: number; blocks: number; version: string }
  | { status: "manual"; reason: "unpriced-surface" | "invalid-scope" | "empty-scope"; version: string };

const validInt = (n: number, max: number) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const manual = (reason: Extract<InstallationEstimate, { status: "manual" }>["reason"]): InstallationEstimate =>
  ({ status: "manual", reason, version: INSTALLATION_PRICING.version });

/** Labor subtotal only: materials, access, urgency, minimum visit rules and commercial
 * discounts are not inferred or automatically added. Confirm the final quote.
 */
export function estimateInstallation(request: InstallationRequest): InstallationEstimate {
  const { version, masonryHoleCents, timeBlockCents, timeBlockMinutes, suggestedHoles } = INSTALLATION_PRICING;
  if (request.mode === "time") {
    if (!validInt(request.minutes, 1440)) return manual("invalid-scope");
    if (!request.minutes) return manual("empty-scope");
    const blocks = Math.ceil(request.minutes / timeBlockMinutes);
    return { status: "estimate", mode: "time", minutes: request.minutes, blocks, cents: blocks * timeBlockCents, version };
  }
  if (request.surface !== "masonry") return manual("unpriced-surface");
  const extra = request.extraHoles ?? 0;
  if (!validInt(extra, 1000) || !Array.isArray(request.items) || request.items.length > 100) return manual("invalid-scope");
  let holes = extra;
  for (const line of request.items) {
    if (!Object.prototype.hasOwnProperty.call(suggestedHoles, line.item) || !validInt(line.quantity, 1000)) return manual("invalid-scope");
    const perItem = line.holesPerItem ?? suggestedHoles[line.item];
    if (!validInt(perItem, 100) || (line.quantity > 0 && perItem === 0)) return manual("invalid-scope");
    holes += line.quantity * perItem;
  }
  if (!holes) return manual("empty-scope");
  if (holes > 1000) return manual("invalid-scope");
  return { status: "estimate", mode: "holes", holes, cents: holes * masonryHoleCents, version };
}

export function formatInstallationCents(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

/** Referência pública de mão de obra, sem prometer o total da visita. */
export const INSTALLATION_PRICE_COPY = `${formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents).replace(/\u00a0/g, " ")}/furo em alvenaria ou ${formatInstallationCents(INSTALLATION_PRICING.timeBlockCents).replace(/\u00a0/g, " ")}/${INSTALLATION_PRICING.timeBlockMinutes} min`;
