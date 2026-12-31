/** Fonte única da cozinha — regra final do proprietário, 31/12/2026. */
import { formatInstallationCents } from "./installationQuote";
export const KITCHEN_PRICING = { firstGroundCents: 25000, laterGroundCents: 20000, aerialPairCents: 25000, gapCents: 10000, telescopicCents: 10000, simpleDrawerCents: 5000 } as const;
export const KITCHEN_PRICE_COPY = `Cozinha modulada: primeiro e segundo módulos térreos ${formatInstallationCents(KITCHEN_PRICING.firstGroundCents)} cada; do terceiro em diante ${formatInstallationCents(KITCHEN_PRICING.laterGroundCents)} cada (até 2 portas por módulo). Aéreo ${formatInstallationCents(KITCHEN_PRICING.aerialPairCents)} por par de portas; vão +${formatInstallationCents(KITCHEN_PRICING.gapCents)}; gaveta telescópica ${formatInstallationCents(KITCHEN_PRICING.telescopicCents)}, trilho ou sem telescópica ${formatInstallationCents(KITCHEN_PRICING.simpleDrawerCents)}. Planejada: orçamento por projeto.`;
export type KitchenDraft = { ground: number; groundMaxDoors: number; aerialDoors: number; gaps: number; telescopic: number; rail: number; simple: number };
export const newKitchenDraft = (): KitchenDraft => ({ ground: 0, groundMaxDoors: 2, aerialDoors: 0, gaps: 0, telescopic: 0, rail: 0, simple: 0 });
export function estimateKitchen(x: KitchenDraft) {
  if (Object.values(x).some(n => !Number.isSafeInteger(n) || n < 0 || n > 100)) return { status: "invalid" as const };
  if (x.ground > 0 && (x.groundMaxDoors < 1 || x.groundMaxDoors > 2)) return { status: "manual" as const };
  const p = KITCHEN_PRICING;
  const lines = [
    { label: "1º e 2º módulos térreos", quantity: Math.min(2, x.ground), unit: p.firstGroundCents },
    { label: "Do 3º módulo térreo em diante", quantity: Math.max(0, x.ground - 2), unit: p.laterGroundCents },
    { label: "Pares de portas aéreas", quantity: Math.ceil(x.aerialDoors / 2), unit: p.aerialPairCents },
    { label: "Vãos (gaveta/nicho)", quantity: x.gaps, unit: p.gapCents },
    { label: "Gavetas telescópicas", quantity: x.telescopic, unit: p.telescopicCents },
    { label: "Gavetas de trilho", quantity: x.rail, unit: p.simpleDrawerCents },
    { label: "Gavetas sem telescópica", quantity: x.simple, unit: p.simpleDrawerCents },
  ].filter(line => line.quantity > 0);
  if (!lines.length) return { status: "empty" as const };
  return { status: "estimate" as const, cents: lines.reduce((sum, l) => sum + l.quantity * l.unit, 0), lines };
}
export function kitchenSummary(x: KitchenDraft): string {
  const est = estimateKitchen(x);
  if (est.status === "empty") return "";
  if (est.status !== "estimate") return "Cozinha: escopo fora da tabela, sob avaliação (térreo limitado a 2 portas por módulo).";
  return `Cozinha: ${est.lines.map(l => `${l.label}: ${l.quantity} × ${formatInstallationCents(l.unit)}`).join("; ")}. Subtotal estimado: ${formatInstallationCents(est.cents)}. Materiais, acesso e deslocamento a confirmar por escrito.`;
}