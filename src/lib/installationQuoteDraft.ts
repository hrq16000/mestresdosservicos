import { estimateInstallation, formatInstallationCents, INSTALLATION_PRICING, type InstallationItem, type InstallationSurface, type InstallationEstimate } from "./installationQuote.ts";

export const INSTALLATION_ITEMS = [
  { key: "rod", label: "Varões de cortina" },
  { key: "smallPicture", label: "Quadros pequenos" },
  { key: "largePicture", label: "Quadros grandes" },
] as const;
export const INSTALLATION_SURFACES = [
  { key: "unknown", label: "Não sei informar" },
  { key: "masonry", label: "Alvenaria" },
  { key: "concrete", label: "Concreto" },
  { key: "drywall", label: "Drywall / gesso" },
  { key: "other", label: "Outro material" },
] as const;
type Mode = "none" | "holes" | "time";
type ItemCounts = Record<InstallationItem, number>;
export type InstallationDraft = {
  mode: Mode;
  surface: InstallationSurface;
  quantities: ItemCounts;
  holesPerItem: ItemCounts;
  extraHoles: number;
  minutes: number;
};

export const newInstallationDraft = (): InstallationDraft => ({
  mode: "none", surface: "unknown",
  quantities: { rod: 0, smallPicture: 0, largePicture: 0 },
  holesPerItem: { ...INSTALLATION_PRICING.suggestedHoles },
  extraHoles: 0, minutes: 0,
});
const bounded = (value: unknown, max: number, fallback = 0): number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value <= max ? value : fallback;

/** Treat localStorage as untrusted; restore only known modes, fields and bounded integers. */
export function restoreInstallationDraft(value: unknown): InstallationDraft {
  const fresh = newInstallationDraft();
  if (!value || typeof value !== "object") return fresh;
  const val = value as Partial<InstallationDraft>;
  if (val.mode === "holes" || val.mode === "time") fresh.mode = val.mode;
  if (INSTALLATION_SURFACES.some((s) => s.key === val.surface)) fresh.surface = val.surface!;
  for (const { key } of INSTALLATION_ITEMS) {
    fresh.quantities[key] = bounded(val.quantities?.[key], 1000);
    fresh.holesPerItem[key] = bounded(val.holesPerItem?.[key], 100, fresh.holesPerItem[key]);
  }
  fresh.extraHoles = bounded(val.extraHoles, 1000);
  fresh.minutes = bounded(val.minutes, 1440);
  return fresh;
}
function holeRequest(draft: InstallationDraft, surface = draft.surface) {
  return { mode: "holes" as const, surface, extraHoles: draft.extraHoles,
    items: INSTALLATION_ITEMS.map(({ key }) => ({ item: key, quantity: draft.quantities[key], holesPerItem: draft.holesPerItem[key] })) };
}
export function draftEstimate(draft: InstallationDraft): InstallationEstimate | null {
  if (draft.mode === "none") return null;
  return draft.mode === "time"
    ? estimateInstallation({ mode: "time", minutes: draft.minutes })
    : estimateInstallation(holeRequest(draft));
}
export function validInstallationScope(draft: InstallationDraft): boolean {
  if (draft.mode === "none") return true;
  // Even unpriced walls need meaningful quantities; never infer their price.
  const scope = draft.mode === "holes" ? estimateInstallation(holeRequest(draft, "masonry")) : draftEstimate(draft);
  return scope?.status === "estimate";
}
export function installationDescription(draft: InstallationDraft): string {
  if (draft.mode !== "holes" || !validInstallationScope(draft)) return "";
  const items = INSTALLATION_ITEMS.filter(({ key }) => draft.quantities[key] > 0)
    .map(({ key, label }) => `${draft.quantities[key]} ${label.toLowerCase()} (${draft.holesPerItem[key]} furos/un.)`);
  if (draft.extraHoles) items.push(`${draft.extraHoles} furos adicionais`);
  return items.join("; ");
}
export function installationSummary(draft: InstallationDraft): string {
  if (draft.mode === "none" || !validInstallationScope(draft)) return "";
  const quote = draftEstimate(draft);
  const basis = draft.mode === "holes"
    ? `Fixações: ${installationDescription(draft)} | Parede: ${INSTALLATION_SURFACES.find((s) => s.key === draft.surface)?.label ?? "Não sei informar"}`
    : `Mão de obra por tempo: ${draft.minutes} min estimados`;
  if (quote?.status !== "estimate") return `${basis} | Valor sob avaliação técnica; superfície sem tarifa automática.`;
  const unit = quote.mode === "holes" ? `${quote.holes} furos a ${formatInstallationCents(INSTALLATION_PRICING.masonryHoleCents)}/furo`
    : `${quote.blocks} bloco(s) de ${INSTALLATION_PRICING.timeBlockMinutes} min a ${formatInstallationCents(INSTALLATION_PRICING.timeBlockCents)}/bloco${quote.halfFraction ? ` + meia fração de ${formatInstallationCents(INSTALLATION_PRICING.halfBlockCents)}` : ""}`;
  return `${basis} | ${unit} | Subtotal estimado de mão de obra: ${formatInstallationCents(quote.cents)} | A confirmar escopo, materiais, acesso e condições antes da contratação.`;
}
export function installationRequestDescription(draft: InstallationDraft, notes: string): string {
  const detail = notes.trim();
  const structured = installationDescription(draft);
  return [detail, structured].filter(Boolean).join(" | ");
}
